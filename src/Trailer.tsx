import { useRef } from "react";

function Trailer({ src }: { src: string }) {
  const videoRef =
    useRef<HTMLVideoElement>(null);
  return (
    <div
      onPointerEnter={() =>
        videoRef.current?.play()}
      onPointerLeave={() =>
        videoRef.current?.pause()}>
      <video ref={videoRef} src={src}
             muted loop />
    </div>
  );
}

export default Trailer;