# 🎬 FireMovie: React + Firebase кино апп

React болон Firebase Authentication ашиглан хийсэн кино үзэх вэб апп. Хэрэглэгч бүртгүүлж, нэвтэрсний дараа кино (YouTube видео) үзнэ.

**Live demo:** https://firemovie-hazel.vercel.app

HelloAI хичээл **7.2 Firebase part 1**-ийн даалгавар ([эх материал](https://github.com/HelloAI-lesson/7.2-Firebase-part-1)).

## Боломжууд

- Имэйл, нууц үгээр бүртгүүлэх (Firebase Authentication)
- Нэвтрэх, гарах
- Бүртгүүлэх ба нэвтрэх хуудсуудын хооронд холбоос
- Зөвхөн нэвтэрсэн хэрэглэгч кино үзнэ
- Бараан загвар, утсан дээр ч зөв харагдана

## Ашигласан технологиуд

- React 19 (Create React App)
- Firebase Authentication
- React Router
- react-firebase-hooks (`useAuthState`)
- Vercel (hosting)

## Бүтэц

```
src/
├── firebase.js        # Firebase тохиргоо (auth, db, storage)
├── App.js             # Хуудсуудын замчлал (routes)
├── index.js           # BrowserRouter, CSS холбох
├── index.css          # Загвар
└── pages/
    ├── Register.jsx   # "/": бүртгүүлэх
    ├── Login.jsx      # "/login": нэвтрэх
    └── Movies.jsx     # "/movies": кино үзэх
```

## Суулгах, ажиллуулах

```bash
git clone https://github.com/unuruua88-ux/firemovie.git
cd firemovie
npm install
npm start
```

Хөтөч дээр http://localhost:3000 хаягаар орно.

## Firebase тохиргоо

1. [Firebase Console](https://console.firebase.google.com/) дээр төсөл үүсгэнэ.
2. **Project settings → Your apps → Web app (`</>`)** нэмээд config-ийг хуулна.
3. `src/firebase.js` доторх `firebaseConfig`-ийг өөрийн config-оор солино.
4. **Authentication → Sign-in method → Email/Password**-ийг идэвхжүүлнэ.

### Яагаад Firebase Storage биш YouTube вэ?

Хичээлийн анхны кодонд видеог Firebase Storage-оос татдаг. Гэвч Firebase Storage одоо **Blaze (төлбөрт) төлөвлөгөө** шаарддаг болсон. Мөн Vercel-ийн үнэгүй төлөвлөгөө 100MB-аас том файл хүлээж авдаггүй. Тиймээс видеог YouTube-д (Unlisted) байршуулж, `<iframe>`-ээр embed хийсэн.

Өөр видео тавих бол `src/pages/Movies.jsx`-ийн `YOUTUBE_ID`-г солино. ID нь `youtu.be/` хойно байгаа хэсэг юм.

## Movies.jsx хэрхэн ажилладаг вэ?

### useEffect

`useEffect` нь компонент render болох үед, эсвэл заасан хувьсагч өөрчлөгдөх бүрт код ажиллуулдаг React hook юм.

```jsx
React.useEffect(() => {
  if (!user) return;                // нэвтрээгүй бол юу ч хийхгүй
  setVideoUrl(`https://www.youtube.com/embed/${YOUTUBE_ID}`);
}, [user]);                         // user өөрчлөгдөх бүрт ажиллана
```

```mermaid
flowchart TD
    A[useEffect] --> B{Хэрэглэгч нэвтэрсэн үү?}
    B -- Үгүй --> C[return: юу ч хийхгүй]
    B -- Тийм --> D[setVideoUrl: YouTube embed URL]
```

### Ternary оператор

`нөхцөл ? үнэн_бол : худал_бол`: нөхцөл шалгах богино хэлбэр.

```jsx
{videoUrl ? (
  <iframe src={videoUrl} ... />   // URL байвал видео харуулна
) : (
  <p>Loading video...</p>         // байхгүй бол "Loading..." гэж гарна
)}
```

```mermaid
flowchart TD
    A[return] --> B{videoUrl байгаа юу?}
    B -- Тийм --> C[YouTube iframe]
    B -- Үгүй --> D[Loading video...]
```

## Deploy (Vercel)

```bash
vercel --prod
```

`vercel.json` доторх rewrite тохиргооны ачаар `/login`, `/movies` хуудсыг refresh хийхэд 404 гарахгүй.

## Лиценз

MIT
