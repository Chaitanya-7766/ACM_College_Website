import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import { supabase } from "./supabaseClient";
import { motion } from "framer-motion";
import "./App.css";

const EVENTS = ["AI Workshop", "Hackathon", "Web Dev Bootcamp"];

const pageAnim = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

/* ================= Contact Section ================= */
function ContactSection() {
  return (
    <motion.section {...pageAnim} id="contact" style={{ padding: "80px 20px", textAlign: "center", background: "#111", color: "white" }}>
      <h2>Contact Us</h2>
      <p>Email: saichaitanyav05@gmail.com</p>
      <p>Phone: 9381744288</p>
    </motion.section>
  );
}

/* ================= Navbar ================= */
function Navbar() {
  return (
    <motion.nav initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} style={{ padding: "20px", background: "#111", color: "white", display: "flex", justifyContent: "space-between" }}>
      <h2>CVR ACM Student Chapter</h2>
      <div>
        <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
        <Link to="/events" style={{ margin: "10px", color: "white" }}>Events</Link>
        <Link to="/gallery" style={{ margin: "10px", color: "white" }}>Gallery</Link>
        <Link to="/register" style={{ margin: "10px", color: "white" }}>Register</Link>
        <a href="/#contact" style={{ margin: "10px", color: "white" }}>Contact</a>
      </div>
    </motion.nav>
  );
}

/* ================= Home Page ================= */
function HomePage() {
  return (
    <motion.div {...pageAnim}>
      <Navbar />
      <section style={{ textAlign: "center", padding: "100px 20px", background: "linear-gradient(135deg,#0f172a,#1e293b)", color: "white" }}>
        <h1>Welcome to CVR ACM Chapter</h1>
        <p>Empowering innovators through technology, research, and collaboration.</p>
      </section>

      <section style={{ padding: "80px 20px", textAlign: "center" }}>
        <h2>Upcoming Events</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, maxWidth: 900, margin: "auto" }}>
          {EVENTS.map((e) => (
            <motion.div key={e} whileHover={{ scale: 1.05 }} style={{ padding: 20, background: "#111", color: "white", borderRadius: 12 }}>{e}</motion.div>
          ))}
        </div>
      </section>

      {/* Faculty Coordinators */}
      <section style={{ padding: "80px 20px", textAlign: "center", background: "#111827", color:"white" }}>
        <h2>Faculty Coordinators</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, maxWidth: 900, margin: "auto" }}>
          {["Faculty 1", "Faculty 2", "Faculty 3"].map((name) => (
            <motion.div key={name} whileHover={{ scale: 1.05 }} style={{ padding: 20, background: "#0f172a", color: "white", borderRadius: 12 }}>
              {name}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Student Coordinators */}
      <section style={{ padding: "80px 20px", textAlign: "center" }}>
        <h2>Student Coordinators</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, maxWidth: 900, margin: "auto" }}>
          {["Student 1", "Student 2", "Student 3"].map((name) => (
            <motion.div key={name} whileHover={{ scale: 1.05 }} style={{ padding: 20, background: "#111827", color: "white", borderRadius: 12 }}>
              {name}
            </motion.div>
          ))}
        </div>
      </section>

      <ContactSection />
    </motion.div>
  );
}

/* ================= Events Page ================= */
function EventsPage() {
  const navigate = useNavigate();
  return (
    <motion.div {...pageAnim}>
      <Navbar />
      <h1 style={{ textAlign: "center" }}>Events</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, padding: 40 }}>
        {EVENTS.map(ev => (
          <motion.div whileHover={{ scale: 1.08 }} key={ev} style={{ padding: 20, background: "#111", color: "white", borderRadius: 12, cursor: "pointer" }} onClick={() => navigate(`/event-register/${encodeURIComponent(ev)}`)}>
            {ev}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ================= Gallery Page ================= */
function GalleryPage() {
  const navigate = useNavigate();
  return (
    <motion.div {...pageAnim}>
      <Navbar />
      <h1 style={{ textAlign: "center" }}>Event Gallery</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, padding: 40 }}>
        {EVENTS.map(ev => (
          <motion.div whileHover={{ scale: 1.08 }} key={ev} style={{ padding: 20, background: "#111", color: "white", borderRadius: 12, cursor: "pointer" }} onClick={() => navigate(`/event-gallery/${encodeURIComponent(ev)}`)}>
            {ev}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ================= Event Registration Page ================= */
/* ================= Event Registration Page ================= */
function EventRegisterPage() {
  const { name } = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    await supabase.from("acm_example").insert([{
      name: form.name.value,
      email: form.email.value,
      roll: form.roll.value,
      event: name
    }]);

    alert("Registered successfully");
    form.reset();
  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    marginBottom: "14px",
    borderRadius: "10px",
    border: "2px solid #6366f1",
    outline: "none",
    fontSize: "15px",
    transition: "0.3s"
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    boxShadow: "0 6px 18px rgba(99,102,241,0.4)"
  };

  return (
    <motion.div initial={{opacity:0,y:40}} animate={{opacity:1,y:0}}>
      <Navbar />

      <h1 style={{ textAlign: "center", marginTop: "30px" }}>
        Register for {name}
      </h1>

      <motion.form
        onSubmit={handleSubmit}
        style={{
          maxWidth: 420,
          margin: "40px auto",
          background: "white",
          padding: 30,
          borderRadius: 18,
          boxShadow: "0 12px 30px rgba(0,0,0,0.1)"
        }}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <input name="name" placeholder="Full Name" required style={inputStyle}/>
        <input name="email" placeholder="Email" required style={inputStyle}/>
        <input name="roll" placeholder="Roll Number" required style={inputStyle}/>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          style={buttonStyle}
        >
          Register Now
        </motion.button>
      </motion.form>
    </motion.div>
  );
}


/* ================= Event Gallery Detail ================= */
function EventGalleryPage() {
  const { name } = useParams();
  return (
    <motion.div {...pageAnim}>
      <Navbar />
      <h1 style={{ textAlign: "center" }}>{name} Gallery</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, padding: 40 }}>
        {[1,2,3,4,5,6].map(i => (
          <motion.img whileHover={{ scale: 1.05 }} key={i} src="https://via.placeholder.com/300" alt="gallery" />
        ))}
      </div>
    </motion.div>
  );
}

/* ================= Choose Event Register ================= */
function RegisterPage() {
  const navigate = useNavigate();
  return (
    <motion.div {...pageAnim}>
      <Navbar />
      <h1 style={{ textAlign: "center" }}>Choose Event to Register</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, padding: 40 }}>
        {EVENTS.map(ev => (
          <motion.div whileHover={{ scale: 1.08 }} key={ev} style={{ padding: 20, background: "#111", color: "white", borderRadius: 12, cursor: "pointer" }} onClick={() => navigate(`/event-register/${encodeURIComponent(ev)}`)}>
            {ev}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ================= Scroll To Top Button ================= */
function ScrollTopButton() {

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <motion.button
      onClick={scrollTop}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      style={{
        position: "fixed",
        bottom: "30px",
        right: "30px",
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        border: "none",
        background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
        color: "white",
        fontSize: "22px",
        cursor: "pointer",
        boxShadow: "0 6px 18px rgba(0,0,0,0.4)",
        zIndex: 999
      }}
    >
      ↑
    </motion.button>
  );
}


/* ================= Router ================= */
function App() {
  return (
    <Router>
      <ScrollTopButton />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/event-register/:name" element={<EventRegisterPage />} />
        <Route path="/event-gallery/:name" element={<EventGalleryPage />} />
      </Routes>
    </Router>
  );
}


export default App;
