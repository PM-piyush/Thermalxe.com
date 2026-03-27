import React, { useState, useCallback, useEffect } from "react";
import { ShieldCheck, Flame, Zap, Menu, X, Star, CheckCircle } from "lucide-react";
import "./styles/ThermalXE.css";
import Logo from "./components/Logo";

// Import components (assuming you split Hero, Problem, etc., into components/)
// import Hero from "./components/Hero";
// import Nav from "./components/Nav";

export default function ThermalXE() {
  const [modal, setModal] = useState(false);
  const open = useCallback(() => setModal(true), []);
  const close = useCallback(() => setModal(false), []);

  // Prevent background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [modal]);

  return (
    <div className="main-wrapper">
      {/* <Nav onContact={open} /> */}
      <main>
        {/* Your sections go here */}
        <section id="top">
           <Logo h={40} />
           <h1>Delivering Food at the Right Temperature</h1>
        </section>
      </main>
      {/* <ContactModal open={modal} onClose={close} /> */}
    </div>
  );
}