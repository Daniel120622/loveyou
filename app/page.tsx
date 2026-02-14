"use client";

import { useEffect, useRef } from "react";

export default function Home() {
  const noBtnRef = useRef<HTMLButtonElement>(null);
  const placeholderRef = useRef<HTMLDivElement>(null);

  const moveNoButton = () => {
    const noBtn = noBtnRef.current;
    const placeholder = placeholderRef.current;
    if (!noBtn || !placeholder) return;

    // Show placeholder only once (keeps layout stable)
    if (!noBtn.classList.contains("moving")) {
      noBtn.classList.add("moving");
      placeholder.style.visibility = "visible";
    }

    const maxX = window.innerWidth - noBtn.offsetWidth - 30;
    const maxY = window.innerHeight - noBtn.offsetHeight - 30;

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
  };

  useEffect(() => {
    const noBtn = noBtnRef.current;
    if (!noBtn) return;

    const handleMouseOver = () => moveNoButton();
    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      moveNoButton();
    };
    const handleClick = (e: MouseEvent) => {
      e.preventDefault();
      moveNoButton();
    };

    noBtn.addEventListener("mouseover", handleMouseOver);
    noBtn.addEventListener("touchstart", handleTouchStart);
    noBtn.addEventListener("click", handleClick);

    return () => {
      noBtn.removeEventListener("mouseover", handleMouseOver);
      noBtn.removeEventListener("touchstart", handleTouchStart);
      noBtn.removeEventListener("click", handleClick);
    };
  }, []);

  const openSweetPage = () => {
    const win = window.open("", "_blank");

    if (win) {
      win.document.write(`
        <!DOCTYPE html>
        <html lang="zh-TW">
        <head>
          <meta charset="UTF-8">
          <title>聰明的選擇！🥰</title>
          <style>
            body {
              margin:0; padding:20px;
              background:linear-gradient(to bottom, #fff0f5, #ffc1e3);
              font-family:"Segoe UI",sans-serif;
              color:#c2185b;
              text-align:center;
              height:100vh;
              display:flex;
              flex-direction:column;
              justify-content:center;
              align-items:center;
            }
            h1 { font-size:2.8rem; margin-bottom:20px; color:#d81b60; }
            img { width:280px; height:280px; object-fit:cover; border-radius:20px; border:6px solid #f8bbd0; margin:20px 0; }
            p { font-size:1.4rem; line-height:1.5; }
          </style>
        </head>
        <body>
          <h1>Smart choice! 💕🥰</h1>
          <img src="/herImage.jpeg" alt="我的寶貝">
          <p>咁快就情人節了❤️<br>Love yu bo ～😘 <br> 等你返黎喔</p>
        </body>
        </html>
      `);
      win.document.close();
    } else {
      alert(
        "Smart choice! 💕🥰\nLove yu bo ～😘 等你返黎喔\n(如果新分頁沒開啟，請允許瀏覽器開新分頁或檢查阻擋設定)"
      );
    }
  };

  return (
    <>
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          height: 100vh;
          background: #ffebee;
          font-family: "Segoe UI", system-ui, sans-serif;
          color: #c2185b;
          overflow: hidden;
        }

        .container {
          height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 20px;
        }

        .heart-photo {
          width: 260px;
          height: 260px;
          object-fit: cover;
          border-radius: 50%;
          border: 8px solid #f8bbd0;
          box-shadow: 0 10px 30px rgba(233, 30, 99, 0.25);
          margin-bottom: 40px;
          transition: transform 0.3s;
        }

        .heart-photo:hover {
          transform: scale(1.08);
        }

        h1 {
          font-size: 2.8rem;
          margin-bottom: 50px;
          color: #d81b60;
          text-shadow: 0 2px 10px rgba(216, 27, 96, 0.2);
          animation: float 3s ease-in-out infinite;
        }

        .buttons-container {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 120px;
          width: 100%;
          max-width: 700px;
          margin: 30px 0;
          position: relative;
        }

        button {
          font-size: 1.6rem;
          padding: 18px 70px;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s;
          font-weight: bold;
          min-width: 180px;
        }

        .yes-btn {
          background: linear-gradient(135deg, #ff4081, #f50057);
          color: white;
          box-shadow: 0 8px 20px rgba(244, 67, 54, 0.4);
        }

        .yes-btn:hover {
          transform: translateY(-6px) scale(1.08);
          box-shadow: 0 14px 30px rgba(244, 67, 54, 0.55);
        }

        .no-btn {
          background: #e0e0e0;
          color: #757575;
          user-select: none;
        }

        .no-btn.moving {
          position: fixed !important;
          z-index: 99;
        }

        .no-placeholder {
          width: 180px;
          min-height: 58px;
          visibility: hidden;
        }

        .no-btn:hover,
        .no-btn:active {
          background: #bdbdbd;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        @media (max-width: 700px) {
          .buttons-container {
            gap: 60px;
          }
          button {
            padding: 16px 50px;
            font-size: 1.4rem;
            min-width: 140px;
          }
          h1 {
            font-size: 2.4rem;
          }
          .heart-photo {
            width: 220px;
            height: 220px;
          }
          .no-placeholder {
            width: 140px;
            min-height: 52px;
          }
        }

        @media (max-width: 500px) {
          .buttons-container {
            gap: 40px;
            flex-direction: column;
          }
          .no-placeholder {
            width: 120px;
            min-height: 48px;
          }
        }
      `}</style>

      <div className="container">
        <img
          src="/myimages.jpeg"
          alt="我們的回憶"
          className="heart-photo"
        />

        <h1>Will you be my Valentine? 💖</h1>

        <div className="buttons-container">
          <button className="yes-btn" onClick={openSweetPage}>
            Yes
          </button>

          <div className="no-placeholder" ref={placeholderRef} />

          <button className="no-btn" ref={noBtnRef} id="noButton">
            No
          </button>
        </div>
      </div>
    </>
  );
}