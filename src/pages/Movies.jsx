import React from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";

// Видео файл: firemovie/public/movies/movie.mp4
// (Firebase Storage нь Blaze төлөвлөгөө шаарддаг тул видеог төсөл дотроо хадгалж байна)
const VIDEO_PATH = "/movies/movie.mp4";

function Movies() {
  const [user, loading] = useAuthState(auth);
  const [videoUrl, setVideoUrl] = React.useState("");

  React.useEffect(() => {
    if (!user) return;
    setVideoUrl(VIDEO_PATH);
  }, [user]);

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>Эхлээд нэвтэрнэ үү.</p>;

  return (
    <div>
      <h1>Movies</h1>
      {videoUrl ? (
        <video controls width="600">
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      ) : (
        <p>Loading video...</p>
      )}
    </div>
  );
}

export default Movies;
