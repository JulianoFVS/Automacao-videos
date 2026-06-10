using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace VideoAutomation.Api.Domain.Entities;

public enum VideoClipStatus
{
    Discovered = 0,
    Approved = 1,
    Scheduled = 2
}

public class VideoClip
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public Guid Id { get; set; }

    [Required]
    [MaxLength(512)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [MaxLength(1024)]
    public string OriginalUrl { get; set; } = string.Empty;

    public long ViewCount { get; set; }

    [Required]
    public VideoClipStatus Status { get; set; } = VideoClipStatus.Discovered;

    [MaxLength(1024)]
    public string? ThumbnailUrl { get; set; }

    [MaxLength(1024)]
    public string? ProcessedFileUrl { get; set; }

    public DateTime? ScheduledDate { get; set; }

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;

    public DateTime? UpdatedAtUtc { get; set; }
}
