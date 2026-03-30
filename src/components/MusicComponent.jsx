import { useState, useRef } from "react";

export default function Music() {
  const audioRef = useRef(null); // referência para o elemento de áudio
  const [isPlaying, setIsPlaying] = useState(false); // estado do áudio

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="MusicBox" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
      <button onClick={togglePlay} style={{ padding: "10px 20px", fontSize: "16px" }}>
        {isPlaying ? "⏸ Pausar" : "▶️ Tocar"}
      </button>
      <audio ref={audioRef} src="/audio/seu-audio.mp3" />
    </div>
  );
}