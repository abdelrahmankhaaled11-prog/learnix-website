
"use client";

import { useState } from "react";

export default function Home() {
  const [showAI, setShowAI] = useState(false);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "أهلاً بك في Learnix 👋 كيف يمكنني مساعدتك؟",
    },
  ]);

  const courses = [
    {
      title: "AI Foundations",
      description:
        "تعلم أساسيات الذكاء الاصطناعي بطريقة سهلة وعملية، من المفاهيم الأساسية حتى التطبيقات الحديثة.",
      price: "1,500 EGP",
      icon: "🤖",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85",
    },
    {
      title: "Web Development",
      description:
        "ابدأ رحلتك في تطوير المواقع والتطبيقات وتعلم أهم التقنيات المطلوبة في سوق العمل.",
      price: "2,000 EGP",
      icon: "💻",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
    },
    {
      title: "Prompt Engineering",
      description:
        "تعلم كيفية كتابة أوامر احترافية للحصول على أفضل النتائج من أدوات الذكاء الاصطناعي.",
      price: "1,200 EGP",
      icon: "⚡",
      image:
        "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1000&q=85",
    },
  ];

  function sendMessage() {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    const lowerMessage = message.toLowerCase();

    let aiReply =
      "أقدر أساعدك في معرفة الكورسات والأسعار والتسجيل في Learnix. اسألني عن أي شيء 👨‍🎓";

    if (
      lowerMessage.includes("سعر") ||
      lowerMessage.includes("الاسعار") ||
      lowerMessage.includes("الأسعار") ||
      lowerMessage.includes("price")
    ) {
      aiReply =
        "أسعار الكورسات تبدأ من 1,200 جنيه. لدينا AI Foundations بسعر 1,500 EGP، وWeb Development بسعر 2,000 EGP، وPrompt Engineering بسعر 1,200 EGP.";
    } else if (
      lowerMessage.includes("ai") ||
      lowerMessage.includes("ذكاء اصطناعي") ||
      lowerMessage.includes("ذكاء")
    ) {
      aiReply =
        "لدينا كورس AI Foundations لتعلم أساسيات الذكاء الاصطناعي بطريقة بسيطة وعملية، ومناسب للطلاب المبتدئين.";
    } else if (
      lowerMessage.includes("web") ||
      lowerMessage.includes("برمجة") ||
      lowerMessage.includes("مواقع")
    ) {
      aiReply =
        "كورس Web Development يساعدك على بداية رحلتك في تطوير المواقع والتطبيقات وتعلم التقنيات الحديثة.";
    } else if (
      lowerMessage.includes("prompt") ||
      lowerMessage.includes("هندسة") ||
      lowerMessage.includes("اوامر") ||
      lowerMessage.includes("أوامر")
    ) {
      aiReply =
        "كورس Prompt Engineering يعلمك كيفية كتابة أوامر احترافية للذكاء الاصطناعي للحصول على نتائج أفضل.";
    } else if (
      lowerMessage.includes("تسجيل") ||
      lowerMessage.includes("اشترك") ||
      lowerMessage.includes("حجز")
    ) {
      aiReply =
        "ممتاز! اختر الكورس المناسب لك، وبعدها يمكنك تسجيل بياناتك من خلال نموذج التسجيل في Learnix.";
    } else if (
      lowerMessage.includes("اهلا") ||
      lowerMessage.includes("أهلا") ||
      lowerMessage.includes("hello") ||
      lowerMessage.includes("hi")
    ) {
      aiReply =
        "أهلاً وسهلاً بك في Learnix 👋 أنا مساعدك الذكي. اسألني عن الكورسات أو الأسعار أو التسجيل.";
    }

    setMessages((prev) => [
      ...prev,
      userMessage,
      {
        sender: "ai",
        text: aiReply,
      },
    ]);

    setMessage("");
  }

  return (
    <main className="page">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          LEARN<span>IX</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="ai-button" onClick={() => setShowAI(true)}>
          ✨ AI Assistant
        </button>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">

        <div className="hero-glow glow-one"></div>
        <div className="hero-glow glow-two"></div>

        <div className="hero-content">
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.161361700588!2d31.318108400000003!3d30.089564700000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583e2f33620b83%3A0xb2ee64dc88f68a7!2zMyDYp9mE2KfZh9ix2KfZhdiMINin2YTZhdmG2KrYstmH2Iwg2KfZhNmF2YLYt9mF2Iwg2YXYrdin2YHYuNipINin2YTZgtin2YfYsdip4oCsIDQ0NjAyMDU!5e0!3m2!1sar!2seg!4v1786536037491!5m2!1sar!2seg"
  width="600"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="strict-origin-when-cross-origin"
/>
          <div className="badge">
            <span className="badge-dot"></span>
            LEARN • DEVELOP • SUCCEED
          </div>

          <h1>
            Learn Today.
            <br />
            <span>Build Your Future.</span>
          </h1>

          <p>
            Learnix is a modern educational platform designed for students
            who want to develop their skills, learn modern technologies,
            and prepare themselves for the future.
          </p>

          <div className="hero-buttons">
            <a href="#programs" className="primary-button">
              Explore Programs →
            </a>

            <button
              className="secondary-button"
              onClick={() => setShowAI(true)}
            >
              ✨ Ask AI Assistant
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <strong>3+</strong>
              <span>Learning Programs</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>AI Assistance</span>
            </div>

            <div>
              <strong>100%</strong>
              <span>Student Focused</span>
            </div>
          </div>
        </div>

        {/* HERO VISUAL */}
        <div className="hero-card">

          <div className="hero-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1000&q=85"
              alt="Learnix AI Education"
              className="hero-image"
            />

            <div className="hero-image-overlay"></div>
          </div>

          <div className="floating-icon icon-one">🤖</div>
          <div className="floating-icon icon-two">💡</div>
          <div className="floating-icon icon-three">🚀</div>

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="hero-center">
            <div className="center-icon">✦</div>
            <h3>LEARNIX</h3>
            <p>Future Learning</p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">

        <div className="section-title">
          <span>ABOUT LEARNIX</span>

          <h2>
            Education <em>Made Simple.</em>
          </h2>

          <p>
            Learnix provides students with practical educational content,
            useful learning resources, and modern programs designed to build
            real-world skills.
          </p>
        </div>

        <div className="features">

          <div className="feature-card">
            <div className="card-number">01</div>

            <div className="icon">🎓</div>

            <h3>For Students</h3>

            <p>
              Educational programs designed specifically to help students
              improve their knowledge and skills.
            </p>

            <div className="card-line"></div>
          </div>

          <div className="feature-card featured-card">
            <div className="card-number">02</div>

            <div className="icon">💡</div>

            <h3>Practical Learning</h3>

            <p>
              Learn through practical examples, useful resources, and
              real-world educational experiences.
            </p>

            <div className="card-line"></div>
          </div>

          <div className="feature-card">
            <div className="card-number">03</div>

            <div className="icon">🤖</div>

            <h3>AI Assistance</h3>

            <p>
              Get quick answers about courses, prices, registration,
              and learning programs.
            </p>

            <div className="card-line"></div>
          </div>

        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="section programs-section">

        <div className="section-title">
          <span>OUR PROGRAMS</span>

          <h2>
            Featured <em>Learning Paths.</em>
          </h2>

          <p>
            Choose the program that matches your learning goals and start
            building your future today.
          </p>
        </div>

        <div className="courses">

          {courses.map((course, index) => (
            <div className="course-card" key={index}>

              <div className="course-image-wrapper">
                <img
                  src={course.image}
                  alt={course.title}
                  className="course-image"
                />

                <div className="course-image-overlay"></div>

                <span className="course-icon">
                  {course.icon}
                </span>
              </div>

              <div className="course-top">
                <span className="course-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{course.title}</h3>

              <p>{course.description}</p>

              <div className="course-bottom">

                <div>
                  <small>Course Price</small>
                  <strong>{course.price}</strong>
                </div>

                <button
                  onClick={() => setShowAI(true)}
                  className="course-button"
                >
                  Ask AI →
                </button>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">

        <div className="cta-glow"></div>

        <div className="contact-content">

          <span>CONTACT LEARNIX</span>

          <h2>
            Let’s Build Your
            <br />
            <em>Future Together.</em>
          </h2>

          <p>
            Have a question about our programs or want to know more about
            Learnix? Contact us directly and our team will be happy to help
            you.
          </p>

          <div className="contact-info">

            <div className="contact-item">
              <div className="contact-icon">📍</div>

              <div>
                <small>OUR LOCATION</small>

                <strong>
                  3 شارع الأهرام، مصر الجديدة
                </strong>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📞</div>

              <div>
                <small>PHONE</small>

                <a href="tel:01020177096">
                  01020177096
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">✉️</div>

              <div>
                <small>EMAIL</small>

                <a href="mailto:abdelrahmankkhaled11@gmail.com">
                  abdelrahmankkhaled11@gmail.com
                </a>
              </div>
            </div>

          </div>

          <a
            className="directions-button"
            href="https://www.google.com/maps/search/?api=1&query=3+شارع+الأهرام+مصر+الجديدة"
            target="_blank"
            rel="noopener noreferrer"
          >
            📍 Get Directions →
          </a>

        </div>

        <div className="contact-card">

          <div className="map-icon">📍</div>

          <h3>Learnix</h3>

          <p>
            3 شارع الأهرام
            <br />
            مصر الجديدة
          </p>

          <div className="map-line"></div>

          <span>CAIRO • EGYPT</span>

        </div>

      </section>

      {/* FOOTER */}
      <footer>

        <div className="logo">
          LEARN<span>IX</span>
        </div>

        <p>
          © 2026 Learnix. All rights reserved.
        </p>

        <div className="footer-text">
          Learn • Develop • Succeed
        </div>

      </footer>

      {/* AI ASSISTANT */}
      {showAI && (
        <div className="ai-overlay">

          <div className="ai-chat">

            <div className="ai-header">

              <div className="ai-profile">

                <div className="ai-avatar">
                  ✦
                </div>

                <div>
                  <strong>Learnix AI</strong>

                  <small>
                    <span className="online-dot"></span>
                    Online • Ready to help
                  </small>
                </div>

              </div>

              <button
                className="close-button"
                onClick={() => setShowAI(false)}
              >
                ×
              </button>

            </div>

            <div className="chat-messages">

              {messages.map((item, index) => (
                <div
                  key={index}
                  className={
                    item.sender === "user"
                      ? "message user-message"
                      : "message ai-message"
                  }
                >

                  {item.sender === "ai" && (
                    <div className="message-ai-icon">
                      ✦
                    </div>
                  )}

                  <span>{item.text}</span>

                </div>
              ))}

            </div>

            <div className="quick-questions">

              <button
                onClick={() => {
                  setMessage("ما هي الكورسات؟");
                }}
              >
                الكورسات؟
              </button>

              <button
                onClick={() => {
                  setMessage("ما هي الأسعار؟");
                }}
              >
                الأسعار؟
              </button>

              <button
                onClick={() => {
                  setMessage("كيف أسجل؟");
                }}
              >
                التسجيل؟
              </button>

            </div>

            <div className="chat-input">

              <input
                type="text"
                placeholder="اكتب سؤالك هنا..."
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
              />

              <button onClick={sendMessage}>
                إرسال
              </button>

            </div>

          </div>
        </div>
      )}

      <style jsx>{`

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          font-family:
            Arial,
            Helvetica,
            sans-serif;
          background: #050816;
          color: #ffffff;
        }

        button,
        a {
          cursor: pointer;
        }

        .page {
          min-height: 100vh;
          overflow: hidden;

          background:
            radial-gradient(
              circle at 85% 5%,
              rgba(124, 58, 237, 0.18),
              transparent 28%
            ),
            radial-gradient(
              circle at 10% 45%,
              rgba(6, 182, 212, 0.08),
              transparent 25%
            ),
            #050816;
        }

        /* NAVBAR */

        .navbar {
          height: 82px;
          padding: 0 7%;

          display: flex;
          align-items: center;
          justify-content: space-between;

          position: sticky;
          top: 0;
          z-index: 50;

          background:
            rgba(5, 8, 22, 0.82);

          border-bottom:
            1px solid rgba(255, 255, 255, 0.07);

          backdrop-filter: blur(20px);
        }

        .logo {
          font-size: 25px;
          font-weight: 900;
          letter-spacing: 3px;
          color: white;
        }

        .logo span {
          color: #8b5cf6;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 38px;
        }

        .nav-links a {
          color: #aeb8d0;
          text-decoration: none;
          font-size: 14px;
          transition: 0.3s;
        }

        .nav-links a:hover {
          color: #a78bfa;
        }

        .ai-button {
          border:
            1px solid rgba(139, 92, 246, 0.5);

          background:
            linear-gradient(
              135deg,
              #7c3aed,
              #2563eb
            );

          color: white;

          padding: 12px 20px;

          border-radius: 10px;

          font-weight: bold;

          transition: 0.3s;

          box-shadow:
            0 0 25px
            rgba(124, 58, 237, 0.2);
        }

        .ai-button:hover {
          transform: translateY(-3px);

          box-shadow:
            0 0 35px
            rgba(124, 58, 237, 0.4);
        }

        /* HERO */

        .hero {
          min-height: 720px;
          padding: 100px 7%;

          display: flex;
          align-items: center;
          justify-content: space-between;

          position: relative;
          gap: 50px;
        }

        .hero-content {
          max-width: 720px;
          position: relative;
          z-index: 5;
        }

        .hero-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }

        .glow-one {
          width: 300px;
          height: 300px;
          right: 10%;
          top: 10%;
          background: rgba(124, 58, 237, 0.12);
        }

        .glow-two {
          width: 250px;
          height: 250px;
          left: 5%;
          bottom: 0;
          background: rgba(6, 182, 212, 0.08);
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 9px;

          padding: 9px 15px;

          border-radius: 30px;

          color: #c4b5fd;

          background:
            rgba(124, 58, 237, 0.08);

          border:
            1px solid rgba(139, 92, 246, 0.3);

          font-size: 11px;
          font-weight: bold;
          letter-spacing: 1.5px;
        }

        .badge-dot {
          width: 7px;
          height: 7px;

          border-radius: 50%;

          background: #22d3ee;

          box-shadow:
            0 0 12px #22d3ee;
        }

        .hero h1 {
          font-size: clamp(52px, 7vw, 88px);
          line-height: 0.98;

          margin: 27px 0;

          letter-spacing: -4px;
        }

        .hero h1 span {
          background:
            linear-gradient(
              90deg,
              #8b5cf6,
              #3b82f6,
              #22d3ee
            );

          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          background-clip: text;
        }

        .hero p {
          max-width: 650px;

          color: #9da9c1;

          font-size: 17px;

          line-height: 1.8;
        }

        .hero-buttons {
          display: flex;
          gap: 15px;
          margin-top: 35px;
        }

        .primary-button {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          border: none;

          text-decoration: none;

          background:
            linear-gradient(
              135deg,
              #7c3aed,
              #2563eb
            );

          color: white;

          padding: 14px 23px;

          border-radius: 11px;

          font-weight: bold;

          transition: 0.3s;

          box-shadow:
            0 10px 35px
            rgba(124, 58, 237, 0.22);
        }

        .primary-button:hover {
          transform: translateY(-3px);

          box-shadow:
            0 15px 45px
            rgba(124, 58, 237, 0.4);
        }

        .secondary-button {
          background:
            rgba(255, 255, 255, 0.02);

          color: white;

          border:
            1px solid rgba(255, 255, 255, 0.13);

          padding: 14px 23px;

          border-radius: 11px;

          font-weight: bold;

          transition: 0.3s;
        }

        .secondary-button:hover {
          border-color:
            rgba(139, 92, 246, 0.6);

          background:
            rgba(124, 58, 237, 0.08);

          transform: translateY(-3px);
        }

        .hero-stats {
          display: flex;
          gap: 45px;
          margin-top: 55px;
        }

        .hero-stats div {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .hero-stats strong {
          font-size: 24px;
          color: white;
        }

        .hero-stats span {
          color: #6f7b93;
          font-size: 12px;
        }

        /* HERO IMAGE */

        .hero-card {
          width: 430px;
          height: 430px;

          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;

          flex-shrink: 0;
        }

        .hero-image-wrapper {
          position: absolute;

          width: 340px;
          height: 340px;

          border-radius: 50%;

          overflow: hidden;

          border:
            1px solid rgba(139, 92, 246, 0.4);

          box-shadow:
            0 0 100px
            rgba(124, 58, 237, 0.2);

          z-index: 1;
        }

        .hero-image {
          width: 100%;
          height: 100%;

          object-fit: cover;

          filter:
            brightness(0.5)
            saturate(0.8);

          transform: scale(1.08);
        }

        .hero-image-overlay {
          position: absolute;
          inset: 0;

          background:
            radial-gradient(
              circle,
              rgba(124, 58, 237, 0.35),
              rgba(5, 8, 22, 0.8)
            );
        }

        .hero-center {
          width: 185px;
          height: 185px;

          border-radius: 50%;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          background:
            rgba(5, 8, 22, 0.82);

          border:
            1px solid rgba(139, 92, 246, 0.55);

          box-shadow:
            0 0 80px
            rgba(124, 58, 237, 0.35),

            inset 0 0 40px
            rgba(37, 99, 235, 0.15);

          z-index: 5;

          backdrop-filter: blur(10px);
        }

        .center-icon {
          font-size: 35px;
          color: #a78bfa;
          margin-bottom: 5px;
        }

        .hero-center h3 {
          margin: 0;
          font-size: 18px;
          letter-spacing: 3px;
        }

        .hero-center p {
          margin: 6px 0 0;
          color: #77839b;
          font-size: 11px;
        }

        .orbit {
          position: absolute;

          border:
            1px solid rgba(139, 92, 246, 0.18);

          border-radius: 50%;

          z-index: 3;
        }

        .orbit-one {
          width: 280px;
          height: 280px;
        }

        .orbit-two {
          width: 420px;
          height: 420px;

          border-color:
            rgba(34, 211, 238, 0.12);
        }

        .floating-icon {
          position: absolute;

          width: 58px;
          height: 58px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 16px;

          background:
            rgba(12, 17, 40, 0.9);

          border:
            1px solid rgba(255, 255, 255, 0.12);

          font-size: 25px;

          box-shadow:
            0 15px 40px
            rgba(0, 0, 0, 0.45);

          z-index: 8;

          animation:
            floating 4s ease-in-out infinite;
        }

        .icon-one {
          top: 35px;
          right: 45px;
        }

        .icon-two {
          left: 10px;
          top: 165px;

          animation-delay: 1s;
        }

        .icon-three {
          right: 25px;
          bottom: 40px;

          animation-delay: 2s;
        }

        @keyframes floating {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-12px);
          }
        }

        /* SECTIONS */

        .section {
          padding: 110px 7%;
        }

        .section-title {
          max-width: 720px;
          margin-bottom: 55px;
        }

        .section-title > span,
        .contact-content > span {
          color: #a78bfa;

          font-size: 12px;

          font-weight: bold;

          letter-spacing: 2px;
        }

        .section-title h2,
        .contact-section h2 {
          font-size:
            clamp(38px, 5vw, 55px);

          line-height: 1.05;

          margin: 15px 0;

          letter-spacing: -2px;
        }

        .section-title h2 em,
        .contact-section h2 em {
          font-style: normal;
          color: #8b5cf6;
        }

        .section-title p,
        .contact-content p {
          color: #8490a8;

          line-height: 1.8;

          font-size: 16px;
        }

        /* FEATURES */

        .features {
          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 20px;
        }

        .feature-card {
          position: relative;

          padding: 35px;

          min-height: 300px;

          overflow: hidden;

          background:
            linear-gradient(
              145deg,
              rgba(20, 25, 50, 0.8),
              rgba(8, 12, 30, 0.8)
            );

          border:
            1px solid rgba(255, 255, 255, 0.07);

          border-radius: 22px;

          transition: 0.4s;
        }

        .feature-card:hover {
          transform: translateY(-8px);

          border-color:
            rgba(139, 92, 246, 0.4);

          box-shadow:
            0 20px 60px
            rgba(0, 0, 0, 0.25);
        }

        .featured-card {
          border-color:
            rgba(124, 58, 237, 0.3);

          background:
            radial-gradient(
              circle at top right,
              rgba(124, 58, 237, 0.15),
              transparent 45%
            ),
            rgba(14, 18, 40, 0.9);
        }

        .card-number {
          position: absolute;

          right: 25px;
          top: 20px;

          color:
            rgba(139, 92, 246, 0.25);

          font-size: 13px;
          font-weight: bold;
        }

        .icon {
          font-size: 36px;
          margin-bottom: 25px;
        }

        .feature-card h3 {
          font-size: 22px;
          margin: 0 0 13px;
        }

        .feature-card p {
          color: #7f8aa2;

          line-height: 1.8;

          font-size: 14px;
        }

        .card-line {
          position: absolute;

          bottom: 0;
          left: 0;

          width: 70px;
          height: 3px;

          background:
            linear-gradient(
              90deg,
              #7c3aed,
              #22d3ee
            );
        }

        /* PROGRAMS */

        .programs-section {
          background:
            linear-gradient(
              180deg,
              rgba(10, 14, 32, 0.9),
              rgba(5, 8, 22, 1)
            );

          border-top:
            1px solid rgba(255, 255, 255, 0.04);

          border-bottom:
            1px solid rgba(255, 255, 255, 0.04);
        }

        .courses {
          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 20px;
        }

        .course-card {
          padding: 18px;

          min-height: 450px;

          background:
            linear-gradient(
              145deg,
              rgba(18, 24, 49, 0.95),
              rgba(8, 12, 29, 0.95)
            );

          border:
            1px solid rgba(255, 255, 255, 0.07);

          border-radius: 22px;

          transition: 0.4s;

          overflow: hidden;
        }

        .course-card:hover {
          transform: translateY(-10px);

          border-color:
            rgba(139, 92, 246, 0.5);

          box-shadow:
            0 25px 70px
            rgba(37, 99, 235, 0.15);
        }

        .course-image-wrapper {
          position: relative;

          width: 100%;
          height: 190px;

          overflow: hidden;

          border-radius: 17px;

          margin-bottom: 20px;
        }

        .course-image {
          width: 100%;
          height: 100%;

          object-fit: cover;

          transition: 0.5s;

          filter:
            brightness(0.65)
            saturate(0.85);
        }

        .course-card:hover .course-image {
          transform: scale(1.08);

          filter:
            brightness(0.8)
            saturate(1.05);
        }

        .course-image-overlay {
          position: absolute;
          inset: 0;

          background:
            linear-gradient(
              180deg,
              rgba(5, 8, 22, 0.05),
              rgba(5, 8, 22, 0.75)
            );
        }

        .course-icon {
          position: absolute;

          right: 14px;
          bottom: 14px;

          width: 52px;
          height: 52px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 15px;

          background:
            rgba(8, 12, 30, 0.85);

          border:
            1px solid rgba(139, 92, 246, 0.4);

          backdrop-filter: blur(10px);

          font-size: 23px;
        }

        .course-top {
          display: flex;

          justify-content: flex-start;

          align-items: center;
        }

        .course-number {
          color: #8b5cf6;

          font-size: 13px;

          font-weight: bold;
        }

        .course-card h3 {
          margin: 15px 0 12px;

          font-size: 24px;
        }

        .course-card > p {
          color: #7f8aa2;

          line-height: 1.8;

          font-size: 14px;

          min-height: 75px;
        }

        .course-bottom {
          margin-top: 25px;

          padding-top: 18px;

          border-top:
            1px solid rgba(255, 255, 255, 0.07);

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 15px;
        }

        .course-bottom div {
          display: flex;

          flex-direction: column;

          gap: 5px;
        }

        .course-bottom small {
          color: #68748c;

          font-size: 10px;
        }

        .course-bottom strong {
          color: #ffffff;

          font-size: 18px;
        }

        .course-button {
          border:
            1px solid rgba(139, 92, 246, 0.35);

          background:
            rgba(124, 58, 237, 0.08);

          color: #c4b5fd;

          padding: 10px 14px;

          border-radius: 9px;

          font-weight: bold;

          transition: 0.3s;
        }

        .course-button:hover {
          background: #7c3aed;

          color: white;

          border-color: #7c3aed;

          transform: translateY(-2px);
        }

        /* CONTACT */

        .contact-section {
          position: relative;

          overflow: hidden;

          padding: 110px 7%;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 60px;

          background:
            radial-gradient(
              circle at 75% 50%,
              rgba(124, 58, 237, 0.18),
              transparent 35%
            );
        }

        .contact-content {
          position: relative;

          z-index: 2;

          max-width: 680px;
        }

        .contact-content h2 {
          margin-bottom: 20px;
        }

        .contact-content p {
          max-width: 600px;
        }

        .contact-info {
          display: grid;

          gap: 14px;

          margin-top: 30px;

          margin-bottom: 25px;
        }

        .contact-item {
          display: flex;

          align-items: center;

          gap: 14px;

          padding: 14px 16px;

          background:
            rgba(255, 255, 255, 0.025);

          border:
            1px solid rgba(255, 255, 255, 0.07);

          border-radius: 13px;

          transition: 0.3s;
        }

        .contact-item:hover {
          transform: translateX(5px);

          border-color:
            rgba(139, 92, 246, 0.35);

          background:
            rgba(124, 58, 237, 0.06);
        }

        .contact-icon {
          width: 42px;
          height: 42px;

          display: flex;

          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          border-radius: 11px;

          background:
            linear-gradient(
              135deg,
              rgba(124, 58, 237, 0.18),
              rgba(37, 99, 235, 0.12)
            );

          border:
            1px solid rgba(139, 92, 246, 0.2);

          font-size: 18px;
        }

        .contact-item small {
          display: block;

          color: #68748c;

          font-size: 9px;

          letter-spacing: 1.5px;

          margin-bottom: 5px;
        }

        .contact-item strong,
        .contact-item a {
          color: #e5e7eb;

          font-size: 14px;

          text-decoration: none;

          font-weight: 600;
        }

        .contact-item a:hover {
          color: #a78bfa;
        }

        .directions-button {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          padding: 13px 20px;

          border-radius: 11px;

          color: white;

          text-decoration: none;

          font-size: 13px;

          font-weight: 700;

          background:
            linear-gradient(
              135deg,
              #7c3aed,
              #2563eb
            );

          box-shadow:
            0 10px 30px
            rgba(124, 58, 237, 0.2);

          transition: 0.3s;
        }

        .directions-button:hover {
          transform: translateY(-3px);

          box-shadow:
            0 15px 40px
            rgba(124, 58, 237, 0.4);
        }

        .contact-card {
          width: 340px;

          min-height: 340px;

          padding: 35px;

          display: flex;

          flex-direction: column;

          align-items: center;

          justify-content: center;

          text-align: center;

          border-radius: 25px;

          background:
            radial-gradient(
              circle at center,
              rgba(124, 58, 237, 0.18),
              transparent 55%
            ),
            rgba(10, 15, 35, 0.85);

          border:
            1px solid rgba(139, 92, 246, 0.22);

          box-shadow:
            0 25px 70px
            rgba(0, 0, 0, 0.35);

          position: relative;

          overflow: hidden;
        }

        .map-icon {
          width: 75px;
          height: 75px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 50%;

          font-size: 32px;

          background:
            linear-gradient(
              135deg,
              rgba(124, 58, 237, 0.25),
              rgba(37, 99, 235, 0.2)
            );

          border:
            1px solid rgba(139, 92, 246, 0.35);

          box-shadow:
            0 0 40px
            rgba(124, 58, 237, 0.2);

          margin-bottom: 22px;
        }

        .contact-card h3 {
          font-size: 25px;

          margin: 0 0 10px;
        }

        .contact-card p {
          color: #8d98af;

          line-height: 1.8;

          font-size: 14px;
        }

        .contact-card span {
          color: #7c3aed;

          font-size: 10px;

          font-weight: 800;

          letter-spacing: 2px;
        }

        .map-line {
          width: 80px;
          height: 2px;

          margin: 20px 0;

          background:
            linear-gradient(
              90deg,
              #7c3aed,
              #22d3ee
            );
        }

        /* FOOTER */

        footer {
          padding: 35px 7%;

          border-top:
            1px solid rgba(255, 255, 255, 0.07);

          display: flex;

          justify-content: space-between;

          align-items: center;

          color: #68748c;

          font-size: 12px;
        }

        footer .logo {
          color: white;
        }

        .footer-text {
          color: #68748c;
        }

        /* AI CHAT */

        .ai-overlay {
          position: fixed;

          inset: 0;

          background:
            rgba(1, 3, 12, 0.78);

          backdrop-filter: blur(12px);

          z-index: 100;

          display: flex;

          align-items: center;

          justify-content: center;

          padding: 20px;
        }

        .ai-chat {
          width: 450px;

          max-width: 100%;

          height: 650px;

          max-height: 90vh;

          background:
            linear-gradient(
              145deg,
              #10152d,
              #080c1d
            );

          border:
            1px solid rgba(139, 92, 246, 0.28);

          border-radius: 24px;

          overflow: hidden;

          display: flex;

          flex-direction: column;

          box-shadow:
            0 30px 100px
            rgba(0, 0, 0, 0.65),

            0 0 60px
            rgba(124, 58, 237, 0.1);
        }

        .ai-header {
          padding: 19px 20px;

          display: flex;

          justify-content: space-between;

          align-items: center;

          border-bottom:
            1px solid rgba(255, 255, 255, 0.07);

          background:
            rgba(255, 255, 255, 0.015);
        }

        .ai-profile {
          display: flex;

          align-items: center;

          gap: 12px;
        }

        .ai-avatar {
          width: 43px;
          height: 43px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 13px;

          background:
            linear-gradient(
              135deg,
              #7c3aed,
              #2563eb
            );

          box-shadow:
            0 0 25px
            rgba(124, 58, 237, 0.3);

          font-size: 20px;
        }

        .ai-header strong {
          display: block;

          font-size: 16px;
        }

        .ai-header small {
          display: flex;

          align-items: center;

          gap: 6px;

          margin-top: 5px;

          color: #7f8aa2;

          font-size: 11px;
        }

        .online-dot {
          width: 6px;
          height: 6px;

          border-radius: 50%;

          background: #22c55e;

          box-shadow:
            0 0 8px #22c55e;
        }

        .close-button {
          width: 36px;
          height: 36px;

          border-radius: 50%;

          border:
            1px solid rgba(255, 255, 255, 0.08);

          background:
            rgba(255, 255, 255, 0.04);

          color: #aeb8d0;

          font-size: 24px;

          transition: 0.3s;
        }

        .close-button:hover {
          background:
            rgba(239, 68, 68, 0.15);

          color: #fca5a5;
        }

        .chat-messages {
          flex: 1;

          padding: 22px;

          overflow-y: auto;

          display: flex;

          flex-direction: column;

          gap: 13px;
        }

        .message {
          max-width: 82%;

          padding: 13px 15px;

          border-radius: 16px;

          line-height: 1.7;

          font-size: 13px;

          display: flex;

          gap: 8px;
        }

        .ai-message {
          align-self: flex-start;

          background:
            rgba(124, 58, 237, 0.08);

          border:
            1px solid rgba(139, 92, 246, 0.15);

          color: #d9dded;
        }

        .user-message {
          align-self: flex-end;

          background:
            linear-gradient(
              135deg,
              #7c3aed,
              #2563eb
            );

          color: white;

          box-shadow:
            0 8px 25px
            rgba(37, 99, 235, 0.15);
        }

        .message-ai-icon {
          color: #a78bfa;

          flex-shrink: 0;
        }

        .quick-questions {
          padding: 0 15px 12px;

          display: flex;

          gap: 7px;

          overflow-x: auto;
        }

        .quick-questions button {
          white-space: nowrap;

          background:
            rgba(124, 58, 237, 0.07);

          border:
            1px solid rgba(139, 92, 246, 0.2);

          color: #b9a8f5;

          padding: 8px 11px;

          border-radius: 9px;

          font-size: 11px;
        }

        .chat-input {
          padding: 15px;

          border-top:
            1px solid rgba(255, 255, 255, 0.07);

          display: flex;

          gap: 9px;
        }

        .chat-input input {
          flex: 1;

          min-width: 0;

          border:
            1px solid rgba(255, 255, 255, 0.1);

          background: #070b18;

          color: white;

          padding: 13px;

          border-radius: 11px;

          outline: none;
        }

        .chat-input input::placeholder {
          color: #566178;
        }

        .chat-input input:focus {
          border-color:
            rgba(139, 92, 246, 0.6);

          box-shadow:
            0 0 20px
            rgba(124, 58, 237, 0.08);
        }

        .chat-input button {
          border: none;

          background:
            linear-gradient(
              135deg,
              #7c3aed,
              #2563eb
            );

          color: white;

          padding: 0 18px;

          border-radius: 11px;

          font-weight: bold;
        }

        /* RESPONSIVE */

        @media (max-width: 1000px) {

          .hero {
            flex-direction: column;

            align-items: flex-start;

            gap: 70px;
          }

          .hero-card {
            align-self: center;
          }

          .features,
          .courses {
            grid-template-columns: 1fr;
          }

          .contact-section {
            flex-direction: column;

            align-items: flex-start;
          }

          .contact-card {
            width: 100%;
            max-width: 400px;
          }
        }

        @media (max-width: 700px) {

          .navbar {
            padding: 0 20px;
          }

          .nav-links {
            display: none;
          }

          .hero {
            padding: 80px 20px;

            min-height: auto;
          }

          .hero h1 {
            font-size: 55px;

            letter-spacing: -3px;
          }

          .hero-buttons {
            flex-direction: column;
          }

          .hero-buttons a,
          .hero-buttons button {
            width: 100%;

            text-align: center;
          }

          .hero-stats {
            gap: 20px;

            flex-wrap: wrap;
          }

          .hero-card {
            width: 320px;
            height: 320px;

            transform: scale(0.9);

            margin: -20px auto;
          }

          .hero-image-wrapper {
            width: 260px;
            height: 260px;
          }

          .hero-center {
            width: 145px;
            height: 145px;
          }

          .orbit-one {
            width: 230px;
            height: 230px;
          }

          .orbit-two {
            width: 310px;
            height: 310px;
          }

          .section {
            padding: 80px 20px;
          }

          .contact-section {
            padding: 80px 20px;
          }

          .contact-card {
            width: 100%;
          }

          .contact-item {
            align-items: flex-start;
          }

          .contact-item strong,
          .contact-item a {
            word-break: break-word;
          }

          .directions-button {
            width: 100%;
          }

          footer {
            padding: 30px 20px;

            flex-direction: column;

            gap: 15px;

            text-align: center;
          }
        }

        @media (max-width: 450px) {

          .ai-button {
            padding: 10px 12px;

            font-size: 11px;
          }

          .hero h1 {
            font-size: 48px;
          }

          .hero-card {
            transform: scale(0.75);

            margin: -45px auto;
          }

          .course-bottom {
            flex-direction: column;

            align-items: flex-start;
          }

          .course-button {
            width: 100%;
          }
        }

      `}</style>
    </main>
  );
}
