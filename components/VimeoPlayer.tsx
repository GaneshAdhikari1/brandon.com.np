type YouTubePlayerProps = {
  videoId?: string;
  title?: string;
};

export function YouTubePlayer({ videoId = "1lgZDHPP7-0", title = "Brandon tailoring video" }: YouTubePlayerProps) {
  return (
    <div className="vimeo-player">
      <iframe
        src={`https://www.youtube.com/embed/${encodeURIComponent(videoId)}?rel=0`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
