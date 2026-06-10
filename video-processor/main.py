import os
import uuid
import asyncio
from typing import Optional

import httpx
from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel, HttpUrl
from moviepy.editor import VideoFileClip
from moviepy.video.fx import all as vfx

app = FastAPI(title="Video Processor")

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), 'outputs')
os.makedirs(OUTPUT_DIR, exist_ok=True)


class ProcessRequest(BaseModel):
    original_url: HttpUrl
    title: Optional[str] = None
    clip_id: Optional[str] = None


class ProcessResponse(BaseModel):
    job_id: str
    status: str


@app.get("/health")
def health():
    return {"status": "ok"}


async def download_file(url: str, target_path: str):
    async with httpx.AsyncClient(follow_redirects=True, timeout=120) as client:
        async with client.stream("GET", url) as resp:
            resp.raise_for_status()
            with open(target_path, "wb") as f:
                async for chunk in resp.aiter_bytes():
                    f.write(chunk)


def process_sync(input_path: str, output_path: str):
    clip = VideoFileClip(input_path)
    w, h = clip.size
    zoom = clip.fx(vfx.resize, 1.03).fx(vfx.crop, width=w, height=h, x_center=w/2, y_center=h/2)
    mirrored = zoom.fx(vfx.mirror_x)
    faster = mirrored.fx(vfx.speedx, 1.02)
    faster.write_videofile(output_path, codec="libx264", audio_codec="aac", preset="veryfast")
    clip.close()


async def process_pipeline(url: str, output_path: str):
    tmp_path = output_path + ".download"
    try:
        await download_file(url, tmp_path)
        loop = asyncio.get_event_loop()
        await loop.run_in_executor(None, process_sync, tmp_path, output_path)
    finally:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)


@app.post("/process", response_model=ProcessResponse, status_code=202)
async def process_endpoint(req: ProcessRequest, bg: BackgroundTasks):
    job_id = req.clip_id or str(uuid.uuid4())
    out_path = os.path.join(OUTPUT_DIR, f"{job_id}.mp4")
    bg.add_task(process_pipeline, str(req.original_url), out_path)
    return ProcessResponse(job_id=job_id, status="queued")
