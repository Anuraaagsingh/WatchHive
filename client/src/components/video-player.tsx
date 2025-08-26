import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, Volume2, VolumeX, Maximize, RotateCcw, RotateCw, X } from "lucide-react";
import type { Movie } from "@shared/schema";

interface VideoPlayerProps {
  movie: Movie;
  isOpen: boolean;
  onClose: () => void;
}

export default function VideoPlayer({ movie, isOpen, onClose }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      switch (e.code) {
        case 'Space':
          e.preventDefault();
          togglePlay();
          break;
        case 'KeyM':
          toggleMute();
          break;
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          skipTime(-10);
          break;
        case 'ArrowRight':
          skipTime(10);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const skipTime = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const handleProgress = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = pos * duration;
    }
  };

  const showControlsTemporarily = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <div 
        className="relative w-full h-full"
        onMouseMove={showControlsTemporarily}
        onMouseLeave={() => isPlaying && setShowControls(false)}
      >
        {/* Video Element */}
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          poster={movie.backgroundUrl || movie.posterUrl}
          onTimeUpdate={handleProgress}
          onLoadedMetadata={handleProgress}
          onClick={togglePlay}
          data-testid="video-player"
        >
          {/* For demo purposes - in production you'd use movie.downloadUrl */}
          <source src="/demo-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Play/Pause overlay */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <Button
              size="icon"
              className="w-20 h-20 rounded-full bg-white/20 hover:bg-white/30 border-2 border-white"
              onClick={togglePlay}
              data-testid="play-overlay-button"
            >
              <Play className="w-8 h-8 text-white fill-current" />
            </Button>
          </div>
        )}

        {/* Controls */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
          
          {/* Top Controls */}
          <div className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex items-center justify-between">
            <div>
              <h1 className="text-lg sm:text-2xl font-bold text-white mb-1">{movie.title}</h1>
              <p className="text-sm text-white/80">{movie.year} • {movie.runtime ? `${movie.runtime}min` : 'Movie'}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="bg-black/50 hover:bg-black/70 rounded-full"
              onClick={onClose}
              data-testid="close-player-button"
            >
              <X className="w-5 h-5 text-white" />
            </Button>
          </div>

          {/* Bottom Controls */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
            
            {/* Progress Bar */}
            <div 
              className="w-full h-1 bg-white/30 rounded-full mb-4 cursor-pointer"
              onClick={handleSeek}
              data-testid="progress-bar"
            >
              <div 
                className="h-full bg-red-600 rounded-full transition-all"
                style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between">
              
              {/* Left Controls */}
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-black/50 hover:bg-black/70 rounded-full"
                  onClick={togglePlay}
                  data-testid="play-pause-button"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 text-white" />
                  ) : (
                    <Play className="w-5 h-5 text-white fill-current" />
                  )}
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden sm:flex bg-black/50 hover:bg-black/70 rounded-full"
                  onClick={() => skipTime(-10)}
                  data-testid="rewind-button"
                >
                  <RotateCcw className="w-4 h-4 text-white" />
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden sm:flex bg-black/50 hover:bg-black/70 rounded-full"
                  onClick={() => skipTime(10)}
                  data-testid="forward-button"
                >
                  <RotateCw className="w-4 h-4 text-white" />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-black/50 hover:bg-black/70 rounded-full"
                  onClick={toggleMute}
                  data-testid="mute-button"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-white" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-white" />
                  )}
                </Button>

                <span className="text-white text-sm">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              {/* Right Controls */}
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden sm:flex bg-black/50 hover:bg-black/70 rounded-full"
                  onClick={() => videoRef.current?.requestFullscreen()}
                  data-testid="fullscreen-button"
                >
                  <Maximize className="w-4 h-4 text-white" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Loading Spinner */}
        {isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin opacity-0 loading:opacity-100"></div>
          </div>
        )}
      </div>
    </div>
  );
}