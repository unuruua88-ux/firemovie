import React from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { signOut } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";

// YouTube видео: https://youtu.be/5ZVBzsMIn2M
// (Firebase Storage нь Blaze төлөвлөгөө шаарддаг тул видеог YouTube-ээс тоглуулж байна)
const YOUTUBE_ID = "5ZVBzsMIn2M";

function Movies() {
  const [user, loading] = useAuthState(auth);
  const [videoUrl, setVideoUrl] = React.useState("");
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  React.useEffect(() => {
    if (!user) return;
    setVideoUrl(`https://www.youtube.com/embed/${YOUTUBE_ID}`);
  }, [user]);

  if (loading) return <p className="center">Loading...</p>;
  if (!user)
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="logo">🎬 FireMovie</div>
          <p>Кино үзэхийн тулд эхлээд нэвтэрнэ үү.</p>
          <Link className="button" to="/login">Нэвтрэх</Link>
        </div>
      </div>
    );

  return (
    <div className="movies-page">
      <header className="navbar">
        <div className="logo">🎬 FireMovie</div>
        <div className="user">
          <span>{user.email}</span>
          <button onClick={handleLogout}>Гарах</button>
        </div>
      </header>

      <main className="movies">
        <h1>Movies</h1>
        {videoUrl ? (
          <div className="video-card">
            <div className="video-wrapper">
              <iframe
                src={videoUrl}
                title="Монгол үндэсний баяр 2026"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <h3>Монгол үндэсний баяр 2026</h3>
          </div>
        ) : (
          <p>Loading video...</p>
        )}
      </main>
    </div>
  );
}

export default Movies;
