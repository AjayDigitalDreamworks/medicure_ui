import React, { useEffect } from "react";
import ai from "../assets/images/ai.jpg";
import cloud from "../assets/images/cloud.jpg";
import doc from "../assets/images/doc.png";
import sc from "../assets/images/sc.jpg";
import ui from "../assets/images/ui.jpg";
import pat from "../assets/images/pat.png";

import { useNavigate } from "react-router-dom";


export default function App() {
     const navigate = useNavigate();



    //  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")); // get logged-in user

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload(); // refresh header state
  };


  useEffect(() => {
    // Scroll reveal using IntersectionObserver
    
    const revealEls = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));

    // Tiny floating offset variance to blobs
    document
      .querySelectorAll(".blob")
      .forEach((b, i) =>
        b.style.setProperty(
          "transform",
          `translateY(${i % 2 ? -6 : 6}px)`
        )
      );

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute("href"));
        if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }, []);

  return (

    <div>
      {/* ---------- STYLES ---------- */}
      <style>{`
        :root {
          --bg-1: #f3fbff;
          --j1: #8b5cf6;
          --j2: #06b6d4;
          --j3: #2da7f6;
          --glass: rgba(255, 255, 255, 0.6);
          --muted: #52606d;
          --card-radius: 16px;
          --maxw: 1200px;
        }
        * { box-sizing: border-box }
        html, body { height: 100% }
        body {
          margin: 0;
          font-family: "Poppins", Inter, system-ui, Segoe UI, Roboto, "Helvetica Neue", Arial;
          background: linear-gradient(180deg, var(--bg-1), #eef9ff 30%);
          color: #05202b;
          overflow-x: hidden;
        }
        .wrap { max-width: var(--maxw); margin: 0 auto; padding: 2rem }
        header {
          position: sticky; top: 16px; z-index: 60;
          margin: 0 auto; padding: 1rem 1.5rem;
          background: linear-gradient(180deg, rgba(255,255,255,0.45), rgba(255,255,255,0.30));
          border-radius: 14px; backdrop-filter: blur(8px);
          box-shadow: 0 8px 30px rgba(11,22,40,0.06);
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
        }
        .brand {
          font-weight: 700; font-size: 1.25rem;
          background: linear-gradient(90deg, var(--j3), var(--j1));
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        nav a { margin: 0 .7rem; color: var(--muted); font-weight: 600; text-decoration: none }
        .cta-btn {
          background: linear-gradient(90deg, var(--j3), var(--j2));
          color: white; padding: .55rem 1.05rem; border-radius: 12px; border: none;
          font-weight: 700; cursor: pointer; box-shadow: 0 12px 30px rgba(13,115,207,0.12);
        }
        .hero { position: relative; padding: 6rem 1rem 4rem; overflow: visible }
        .hero-inner {
          display: grid; grid-template-columns: 1fr 420px; gap: 2rem; align-items: center;
          max-width: var(--maxw); margin: 0 auto;
        }
        .hero h1 { font-size: 2.6rem; line-height: 1.02; margin: 0 0 .6rem }
        .hero p { color: var(--muted); margin: 0 0 1.25rem; font-size: 1.05rem }
        .hero .actions { display: flex; gap: 1rem; flex-wrap: wrap }
        .jelly-layer { position: absolute; inset: 0; pointer-events: none; z-index: 0 }
        .blob { position: absolute; border-radius: 50%; filter: blur(30px); opacity: .85; mix-blend-mode: screen; animation: floaty 8s ease-in-out infinite }
        .blob.b1 { width:420px; height:420px; left:-8%; top:-10%; background: radial-gradient(circle at 30% 30%, var(--j1), transparent 40%) }
        .blob.b2 { width:360px; height:360px; right:-6%; top:-6%; background: radial-gradient(circle at 70% 30%, var(--j2), transparent 40%); animation-duration:10s }
        .blob.b3 { width:220px; height:220px; left:15%; bottom:-4%; background: radial-gradient(circle at 50% 50%, var(--j3), transparent 35%); animation-duration:12s }
        .blob.b4 { width:180px; height:180px; right:20%; bottom:2%; background: radial-gradient(circle at 40% 60%, #ffd6f3, transparent 40%); opacity:.6; animation-duration:9s }
        @keyframes floaty { 0%{transform:translateY(0)} 50%{transform:translateY(-24px) translateX(10px)} 100%{transform:translateY(0)} }
        .hero-card {
          background: linear-gradient(180deg, rgba(255,255,255,0.8), rgba(255,255,255,0.65));
          border-radius:18px; padding:1.4rem; backdrop-filter: blur(10px);
          box-shadow:0 12px 30px rgba(11,22,40,0.06); z-index:3;
        }
        .hero-ill {
          width:400px; height:420px; border-radius:14px;
          background-image:url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80');
          background-size:cover; background-position:center;
          animation:floatHero 8s ease-in-out infinite;
        }
        @keyframes floatHero { 0%{transform:translateY(0)} 50%{transform:translateY(-10px)} 100%{transform:translateY(0)} }
        .features, .services, .why, .testimonials { display: grid; gap: 1.4rem; margin-top: 2rem }
        .features { grid-template-columns: repeat(3, 1fr) }
        .services { grid-template-columns: repeat(3, 1fr) }
        .why { grid-template-columns: repeat(4, 1fr) }
        .testimonials { grid-template-columns: repeat(3, 1fr) }
        .card, .service, .testimonial {
          background: linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.82));
          padding:1rem; border-radius:14px; box-shadow:0 10px 30px rgba(10,20,30,0.06);
          transition: transform .35s, box-shadow .35s;
        }
        .card:hover { transform:translateY(-8px); box-shadow:0 20px 40px rgba(10,20,30,0.08) }
        .card img, .service img, .why img, .testimonial img { width:100%; border-radius:10px; margin-bottom:.6rem; object-fit:cover }
        .sep { width:100%; height:120px; margin:2rem 0 }
        .section-head { display:flex; align-items:center; justify-content:space-between; gap:1rem; margin-bottom:1rem }
        .section-title { font-size:1.6rem; font-weight:700; background:linear-gradient(90deg,var(--j3),var(--j1)); -webkit-background-clip:text; -webkit-text-fill-color:transparent }
        .muted { color:var(--muted) }
        .reveal { opacity:0; transform:translateY(14px); transition:opacity .7s ease, transform .7s ease }
        .reveal.visible { opacity:1; transform:none }
        @media (max-width:1000px) {
          .hero-inner { grid-template-columns: 1fr }
          .hero-ill { height: 320px }
          .features { grid-template-columns: repeat(2, 1fr) }
          .services { grid-template-columns: repeat(2, 1fr) }
          .why { grid-template-columns: repeat(2, 1fr) }
          .testimonials { grid-template-columns: 1fr }
        }
        @media (max-width:640px) {
          nav { display:none }
          .features, .services, .why { grid-template-columns: 1fr }
        }
      `}</style>

      {/* Floating Jelly Background */}
      <div className="jelly-layer" aria-hidden="true">
        <div className="blob b1"></div>
        <div className="blob b2"></div>
        <div className="blob b3"></div>
        <div className="blob b4"></div>
      </div>

      {/* MAIN WRAPPER */}
      <div className="wrap">
        {/* HEADER */}
      <header>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <div className="brand">MediCure</div>
        <div style={{ fontSize: ".9rem", color: "var(--muted)" }}>
          Smart Hospital Management
        </div>
      </div>

      <nav>
        <a href="#about">About</a>
        <a href="#features">Features</a>
        <a href="#services">Services</a>
        <a href="#why">Why</a>
      </nav>

      <div style={{ display: "flex", gap: ".6rem", alignItems: "center" }}>
        {user ? (
          <>
            {user.role === "admin" || user.role === "doctor" && (
              <a className="cta-btn" href="http://localhost:4000/admin/dashboard">
                Admin Dashboard
              </a>
            )}
            {user.role === "patient" && (
              <a className="cta-btn" href="http://localhost:4000/patient/dashboard">
                Patient Dashboard
              </a>
            )}
            <button
              style={{
                background: "none",
                border: "2px solid rgba(0,0,0,0.06)",
                padding: ".45rem .65rem",
                borderRadius: "10px",
                cursor: "pointer",
              }}
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button className="cta-btn" onClick={() => navigate("/login")}>
              Start Trial
            </button>
            <button
              style={{
                background: "none",
                border: "2px solid rgba(0,0,0,0.06)",
                padding: ".45rem .65rem",
                borderRadius: "10px",
                cursor: "pointer",
              }}
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </>
        )}
      </div>
    </header>

        {/* HERO */}
        <section className="hero" id="top">
          <div className="hero-inner">
            <div className="hero-copy reveal">
              <span className="kicker">New</span>
              <h1>Smart, Secure & Fluid Hospital Management</h1>
              <p>
                Bring joy to workflows — with fluid UI, intelligent scheduling,
                and encrypted records. Designed to feel as calm and flowing as a
                jellyfish in open water.
              </p>
              <div className="actions">
                <button className="cta-btn">Get Started</button>
                <button
                  className="cta-btn"
                  style={{
                    background: "linear-gradient(90deg,var(--j1),var(--j3))",
                  }}
                >
                  Explore features
                </button>
              </div>
            </div>
            <div className="hero-card reveal" style={{ justifySelf: "end" }}>
              <div className="hero-ill"></div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <svg className="sep" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M0,40 C360,120 1080,0 1440,60 L1440,120 L0,120 Z"
            fill="white"
          ></path>
        </svg>
        <section id="about" className="reveal">
          <div className="section-head">
            <h2 className="section-title">About MediCure</h2>
            <div className="muted">
              We connect admissions, care teams, and operations — all in one
              flowing platform.
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 420px",
              gap: "1.2rem",
              alignItems: "center",
            }}
          >
            <div style={{ paddingRight: "1rem" }}>
              <p className="muted">
                MediCure helps hospitals reduce administrative load and improve
                patient outcomes with smart automation, role-based dashboards,
                and secure record storage.
              </p>
              <ul style={{ color: "var(--muted)", lineHeight: 1.6 }}>
                <li>AI-assisted scheduling & load balancing</li>
                <li>Encrypted cloud records with versioning</li>
                <li>Visual analytics for decision-making</li>
              </ul>
            </div>
            <div
              style={{
                borderRadius: "14px",
                overflow: "hidden",
                boxShadow: "0 18px 40px rgba(11,22,40,0.06)",
              }}
            >
              <img
                src="https://img.freepik.com/premium-photo/crossed-arms-serious-portrait-doctors-hospital-with-confidence-medical-career-pride-teamwork-surgeon-mentor-with-healthcare-interns-university-practical-education-clinic_590464-478374.jpg"
                alt="Hospital team"
                style={{ width: "100%", display: "block" }}
              />
            </div>
          </div>
        </section>

        {/* REST CONTINUES... */}

{/* Top Separator */}
      <svg className="sep top-sep" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path
          d="M0,80 C480,0 960,160 1440,40 L1440,120 L0,120 Z"
          fill="rgba(255,255,255,0.95)"
        ></path>
      </svg>

      {/* Features Section */}
      <section id="features" className="features-section reveal">
        <div className="section-head">
          <h2 className="section-title">Key Features</h2>
          <div className="muted">Everything you need for modern hospital operations.</div>
        </div>

        <div className="features">
          <div className="card reveal">
            <img
              src="https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=1200&q=80"
              alt="Analytics dashboard"
            />
            <h3>Advanced Analytics</h3>
            <p>
              Real-time visual dashboards for occupancy, KPIs, and outcomes — built for quick insights and
              action.
            </p>
          </div>

          <div className="card reveal">
            <img src={sc} alt="Scheduling" />
            <h3>Smart Scheduling</h3>
            <p>
              AI-based appointment and shift scheduling that reduces conflicts and improves utilization.
            </p>
          </div>

          <div className="card reveal">
            <img src={cloud} alt="Secure records" />
            <h3>Secure Cloud Records</h3>
            <p>
              End-to-end encryption, audit trails, access controls, and compliance-ready storage.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Separator */}
      <svg className="sep bottom-sep" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path
          d="M0,40 C360,-40 1080,120 1440,60 L1440,120 L0,120 Z"
          fill="white"
        ></path>
      </svg>

       {/* ---- Services Section ---- */}
      <section id="services" className="reveal">
        <div className="section-head">
          <h2 className="section-title">Our Services</h2>
          <div className="muted">
            Tailored modules for care teams, doctors and administrators.
          </div>
        </div>

        <div className="services">
          <div className="service reveal">
            <img
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80"
              alt="Patient care management"
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: ".6rem",
              }}
            />
            <h4>Patient Care Management</h4>
            <p className="muted">
              Full lifecycle tracking, secure messaging and transparent care
              plans.
            </p>
          </div>

          <div className="service reveal">
            <img
              src={doc}
              alt="Doctor dashboard"
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: ".6rem",
              }}
            />
            <h4>Doctor Dashboard</h4>
            <p className="muted">
              Contextual patient view: notes, labs, images and e-prescriptions
              in one place.
            </p>
          </div>

          <div className="service reveal">
            <img
              src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80"
              alt="Administration automation"
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: ".6rem",
              }}
            />
            <h4>Administration Automation</h4>
            <p className="muted">
              Billing, resource allocation and automated reports — reduce manual
              work.
            </p>
          </div>
        </div>
      </section>

      {/* ---- Why Section ---- */}
      <section id="why" className="reveal">
        <div className="section-head">
          <h2 className="section-title">Why Hospitals Choose MediCure</h2>
          <div className="muted">Reliable, intelligent and beautiful.</div>
        </div>

        <div className="why">
          <div className="card reveal">
            <img
              src={cloud}
              alt="Reliable cloud"
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: ".6rem",
              }}
            />
            <h4>Reliable Cloud</h4>
            <p className="muted">
              Geo-redundant networks, 99.99% uptime and fast recovery.
            </p>
          </div>

          <div className="card reveal">
            <img
              src={ai}
              alt="AI intelligence"
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: ".6rem",
              }}
            />
            <h4>AI Intelligence</h4>
            <p className="muted">
              Predictive analytics for demand and staffing optimization.
            </p>
          </div>

          <div className="card reveal">
            <img
              src={ui}
              alt="Modern UI"
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: ".6rem",
              }}
            />
            <h4>Modern UI</h4>
            <p className="muted">
              Minimal, accessible and designed for low training time.
            </p>
          </div>

          <div className="card reveal">
            <img
              src={sc}
              alt="Security"
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: ".6rem",
              }}
            />
            <h4>Security</h4>
            <p className="muted">
              Role-based access, audit logs and strict encryption.
            </p>
          </div>
        </div>
      </section>


      {/* ---- Testimonials Section ---- */}
      <section className="reveal" aria-labelledby="testimonials">
        <div className="section-head">
          <h2 id="testimonials" className="section-title">
            What Our Clients Say
          </h2>
          <div className="muted">Real feedback from real hospitals.</div>
        </div>

        <div className="testimonials">
          <div className="testimonial reveal">
            <img
              src="https://randomuser.me/api/portraits/women/45.jpg"
              alt="Dr Neha"
            />
            <p>
              "MediCure streamlined our workflows and improved patient
              satisfaction rates dramatically!"
            </p>
            <strong>- Dr. Neha Sharma</strong>
          </div>

          <div className="testimonial reveal">
            <img
              src="https://randomuser.me/api/portraits/men/46.jpg"
              alt="Rajesh"
            />
            <p>
              "The automation tools cut admin costs by 40%. Highly recommend
              MediCure."
            </p>
            <strong>- Rajesh Verma, Admin</strong>
          </div>

          <div className="testimonial reveal">
            <img
              src="https://randomuser.me/api/portraits/women/50.jpg"
              alt="Ritika"
            />
            <p>
              "As a patient, booking and accessing reports has never been
              easier."
            </p>
            <strong>- Ritika Patel</strong>
          </div>
        </div>
      </section>

      {/* ---- Call to Action Section ---- */}
      <section
        className="reveal"
        style={{
          marginTop: "2rem",
          background:
            "linear-gradient(90deg,rgba(11,86,158,0.06),rgba(11,86,158,0.02))",
          padding: "2rem",
          borderRadius: "14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>Ready to transform your hospital?</h2>
          <p style={{ margin: 0, color: "var(--muted)" }}>
            Start your free trial or book a demo today.
          </p>
        </div>

        <div style={{ display: "flex", gap: ".6rem" }}>
          <button
            className="cta-btn"
            onClick={() => (window.location.href = "/api/auth/register")}
          >
            Get Started
          </button>
          <button
            style={{
              background: "none",
              border: "2px solid rgba(0,0,0,0.06)",
              padding: ".45rem .65rem",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            Book Demo
          </button>
        </div>
      </section>

      {/* ---- Footer Section ---- */}
      <footer className="reveal">
        <div
          style={{
            maxWidth: "var(--maxw)",
            margin: "0 auto",
            padding: "1rem",
            textAlign: "center",
          }}
        >
          <h3 style={{ margin: ".3rem 0" }}>MediCure</h3>
          <p style={{ color: "var(--muted)", margin: ".3rem 0" }}>
            Smart Hospital Management — simplifying care with flowing interfaces.
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              marginTop: ".6rem",
              flexWrap: "wrap",
            }}
          >
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
          </div>

          <p style={{ color: "#94a3b8", marginTop: "1rem" }}>
            © 2025 MediCure. All rights reserved.
          </p>
        </div>
      </footer>


      </div>
    </div>
  );
}
