type VimeoPlayerProps = {
  videoId?: string;
  title?: string;
};

export function VimeoPlayer({ videoId = process.env.NEXT_PUBLIC_VIMEO_VIDEO_ID, title = "Brandon tailoring video" }: VimeoPlayerProps) {
  if (!videoId) {
    return (
      <div className="vimeo-player vimeo-player-placeholder" role="img" aria-label="Vimeo video placeholder">
        <span>VIMEO VIDEO</span>
        <small>Add your Vimeo video ID in NEXT_PUBLIC_VIMEO_VIDEO_ID.</small>
      </div>
    );
  }

  return (
    <div className="vimeo-player">
      <iframe
        src={`https://player.vimeo.com/video/${encodeURIComponent(videoId)}?dnt=1`}
        title={title}
        loading="lazy"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
