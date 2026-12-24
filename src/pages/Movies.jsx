import React from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";

// YouTube видео: https://youtu.be/5ZVBzsMIn2M
// (Firebase Storage нь Blaze төлөвлөгөө шаарддаг тул видеог YouTube-ээс тоглуулж байна)
const YOUTUBE_ID = "5ZVBzsMIn2M";

function Movies() {
  const [user, loading] = useAuthState(auth);
  const [videoUrl, setVideoUrl] = React.useState("");

  React.useEffect(() => {
    if (!user) return;
    setVideoUrl(`https://www.youtube.com/embed/${YOUTUBE_ID}`);
  }, [user]);

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>Эхлээд нэвтэрнэ үү.</p>;

  return (
    <div>
      <h1>Movies</h1>
      {videoUrl ? (
        <iframe
          width="600"
          height="338"
          src={videoUrl}
          title="Монгол үндэсний баяр 2026"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ border: 0 }}
        ></iframe>
      ) : (
        <p>Loading video...</p>
      )}
    </div>
  );
}

export default Movies;
