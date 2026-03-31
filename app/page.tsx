"use client";
import React from "react";
import Image from "next/image";
import { useTheme } from "next-themes";

const servicios = [
  { nombre: "Corte Clásico", desc: "Corte tradicional con tijera y navaja", precio: "$120", tiempo: "45 min" },
  { nombre: "Corte + Barba", desc: "Corte completo con perfilado de barba", precio: "$180", tiempo: "60 min" },
  { nombre: "Afeitado Clásico", desc: "Afeitado con navaja y toalla caliente", precio: "$100", tiempo: "30 min" },
  { nombre: "Diseño de Barba", desc: "Perfilado y diseño personalizado", precio: "$80", tiempo: "30 min" },
  { nombre: "Corte Infantil", desc: "Corte para niños hasta 12 años", precio: "$90", tiempo: "30 min" },
  { nombre: "Color + Corte", desc: "Tinte y corte en una sola sesión", precio: "$250", tiempo: "90 min" },
];

const barberos = [
  { nombre: "Carlos V.", especialidad: "Cortes clásicos y fade", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&q=80" },
  { nombre: "Miguel R.", especialidad: "Diseño de barba y perfilado", img: "https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?w=400&q=80" },
  { nombre: "Diego S.", especialidad: "Colorimetría y cortes modernos", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80" },
];

const horarios = [
  { dia: "Lunes – Viernes", hora: "9:00 – 20:00" },
  { dia: "Sábado", hora: "9:00 – 18:00" },
  { dia: "Domingo", hora: "10:00 – 15:00" },
];

const navLinks = ["#servicios", "#barberos", "#cita", "#ubicacion"];
const navLabels = ["Servicios", "Barberos", "Reservar cita", "Ubicación"];

const horas = ["9:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];

export default function Home() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [cita, setCita] = React.useState({ nombre: "", telefono: "", servicio: "", barbero: "", fecha: "", hora: "" });
  const [citaConfirmada, setCitaConfirmada] = React.useState(false);

  function handleCita(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setCita({ ...cita, [e.target.name]: e.target.value });
  }

  function confirmarCita() {
    if (!cita.nombre || !cita.telefono || !cita.servicio || !cita.fecha || !cita.hora) return;
    setCitaConfirmada(true);
  }

  function nuevaCita() {
    setCita({ nombre: "", telefono: "", servicio: "", barbero: "", fecha: "", hora: "" });
    setCitaConfirmada(false);
  }

  const mensajeWA = `Hola, quiero agendar una cita en Blade & Co.%0ANombre: ${cita.nombre}%0AServicio: ${cita.servicio}%0ABarbero: ${cita.barbero || "Sin preferencia"}%0AFecha: ${cita.fecha}%0AHora: ${cita.hora}`;

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "var(--color-bg)", color: "var(--color-text-primary)" }}>

      {/* NAVBAR */}
      <nav style={{ backgroundColor: "var(--color-bg)", borderBottom: "1px solid var(--color-border)" }} className="sticky top-0 z-10 px-6 py-4">
        <div className="flex justify-between items-center">
          <span className="text-xl font-medium tracking-widest" style={{ color: "var(--color-accent)" }}>BLADE & CO.</span>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button className="md:hidden p-2 rounded-lg" style={{ border: "1px solid var(--color-border)" }} onClick={() => setMenuOpen(!menuOpen)}>
              <div style={{ width: 18, height: 2, backgroundColor: "var(--color-text-primary)", marginBottom: 4 }} />
              <div style={{ width: 18, height: 2, backgroundColor: "var(--color-text-primary)", marginBottom: 4 }} />
              <div style={{ width: 18, height: 2, backgroundColor: "var(--color-text-primary)" }} />
            </button>
            <div className="hidden md:flex gap-6 text-sm" style={{ color: "var(--color-text-muted)" }}>
              {navLabels.map((label, i) => (
                <a key={label} href={navLinks[i]} style={{ color: "var(--color-text-muted)" }}>{label}</a>
              ))}
            </div>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden flex flex-col gap-4 pt-4 pb-2 text-sm" style={{ borderTop: "1px solid var(--color-border)", marginTop: 12 }}>
            {navLabels.map((label, i) => (
              <a key={label} href={navLinks[i]} style={{ color: "var(--color-text-muted)" }} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative flex items-center justify-center text-white text-center" style={{ height: "clamp(350px, 65vw, 550px)" }}>
        <Image src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200&q=80" alt="Barbería" fill sizes="100vw" className="object-cover brightness-40" />
        <div className="relative z-10 px-6">
          <p className="text-xs tracking-widest mb-3" style={{ color: "var(--color-accent)" }}>BARBERÍA URBANA · SALTILLO</p>
          <h1 className="font-medium mb-4" style={{ fontSize: "clamp(32px, 7vw, 56px)" }}>El corte que mereces</h1>
          <p className="text-gray-300 mb-8" style={{ fontSize: "clamp(14px, 3vw, 18px)" }}>Profesionales, precisos y con estilo</p>
          <a href="#cita" style={{ backgroundColor: "var(--color-accent)", color: "#000" }} className="px-10 py-3 rounded-lg text-sm font-medium">Agendar cita</a>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest mb-2" style={{ color: "var(--color-accent)" }}>LO QUE HACEMOS</p>
          <h2 className="text-2xl font-medium mb-10">Servicios</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {servicios.map((s) => (
              <div key={s.nombre} style={{ backgroundColor: "var(--color-bg-card)", border: "1px solid var(--color-border)" }} className="rounded-2xl p-6">
                <p className="font-medium mb-1">{s.nombre}</p>
                <p className="text-sm mb-4" style={{ color: "var(--color-text-muted)" }}>{s.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="font-medium" style={{ color: "var(--color-accent)" }}>{s.precio}</span>
                  <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>{s.tiempo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BARBEROS */}
      <section id="barberos" className="px-6 py-16" style={{ backgroundColor: "var(--color-bg-secondary)" }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest mb-2" style={{ color: "var(--color-accent)" }}>NUESTRO EQUIPO</p>
          <h2 className="text-2xl font-medium mb-10">Los barberos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {barberos.map((b) => (
              <div key={b.nombre} style={{ backgroundColor: "var(--color-bg-card)", border: "1px solid var(--color-border)" }} className="rounded-2xl overflow-hidden">
                <div className="relative h-56">
                  <Image src={b.img} alt={b.nombre} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover object-top" />
                </div>
                <div className="p-5">
                  <p className="font-medium mb-1">{b.nombre}</p>
                  <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>{b.especialidad}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIMULACIÓN DE CITA */}
      <section id="cita" className="px-6 py-16">
        <div className="max-w-lg mx-auto">
          <p className="text-xs tracking-widest mb-2" style={{ color: "var(--color-accent)" }}>AGENDA</p>
          <h2 className="text-2xl font-medium mb-10">Reservar cita</h2>

          {!citaConfirmada ? (
            <div className="flex flex-col gap-4">
              <input name="nombre" value={cita.nombre} onChange={handleCita} placeholder="Tu nombre" style={{ backgroundColor: "var(--color-bg-card)", border: "1px solid var(--color-border)", color: "var(--color-text-primary)" }} className="rounded-xl px-4 py-3 focus:outline-none w-full" />
              <input name="telefono" value={cita.telefono} onChange={handleCita} placeholder="Teléfono" type="tel" style={{ backgroundColor: "var(--color-bg-card)", border: "1px solid var(--color-border)", color: "var(--color-text-primary)" }} className="rounded-xl px-4 py-3 focus:outline-none w-full" />
              <select name="servicio" value={cita.servicio} onChange={handleCita} style={{ backgroundColor: "var(--color-bg-card)", border: "1px solid var(--color-border)", color: cita.servicio ? "var(--color-text-primary)" : "var(--color-text-muted)" }} className="rounded-xl px-4 py-3 focus:outline-none w-full">
                <option value="">Selecciona un servicio</option>
                {servicios.map((s) => <option key={s.nombre} value={s.nombre}>{s.nombre} — {s.precio}</option>)}
              </select>
              <select name="barbero" value={cita.barbero} onChange={handleCita} style={{ backgroundColor: "var(--color-bg-card)", border: "1px solid var(--color-border)", color: "var(--color-text-primary)" }} className="rounded-xl px-4 py-3 focus:outline-none w-full">
                <option value="">Sin preferencia de barbero</option>
                {barberos.map((b) => <option key={b.nombre} value={b.nombre}>{b.nombre}</option>)}
              </select>
              <input name="fecha" value={cita.fecha} onChange={handleCita} type="date" style={{ backgroundColor: "var(--color-bg-card)", border: "1px solid var(--color-border)", color: "var(--color-text-primary)" }} className="rounded-xl px-4 py-3 focus:outline-none w-full" />
              <select name="hora" value={cita.hora} onChange={handleCita} style={{ backgroundColor: "var(--color-bg-card)", border: "1px solid var(--color-border)", color: cita.hora ? "var(--color-text-primary)" : "var(--color-text-muted)" }} className="rounded-xl px-4 py-3 focus:outline-none w-full">
                <option value="">Selecciona una hora</option>
                {horas.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
              <button onClick={confirmarCita} style={{ backgroundColor: "var(--color-accent)", color: "#000" }} className="py-3 rounded-xl font-medium w-full">Confirmar cita</button>
            </div>
          ) : (
            <div style={{ backgroundColor: "var(--color-bg-card)", border: "1px solid var(--color-border)" }} className="rounded-2xl p-8 text-center">
              <p className="text-3xl mb-4">✂️</p>
              <p className="font-medium text-lg mb-2">¡Cita confirmada!</p>
              <p className="text-sm mb-1" style={{ color: "var(--color-text-muted)" }}>{cita.nombre} — {cita.servicio}</p>
              <p className="text-sm mb-1" style={{ color: "var(--color-text-muted)" }}>{cita.fecha} a las {cita.hora}</p>
              <p className="text-sm mb-6" style={{ color: "var(--color-text-muted)" }}>{cita.barbero || "Sin preferencia de barbero"}</p>
              <a href={`https://wa.me/528001234567?text=${mensajeWA}`} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "var(--color-whatsapp)" }} className="inline-block text-white px-8 py-3 rounded-xl text-sm mb-4 w-full">Confirmar por WhatsApp</a>
              <button onClick={nuevaCita} style={{ border: "1px solid var(--color-border)", color: "var(--color-text-muted)" }} className="text-sm px-6 py-2 rounded-xl w-full">Agendar otra cita</button>
            </div>
          )}
        </div>
      </section>

      {/* UBICACIÓN */}
      <section id="ubicacion" className="px-6 py-16" style={{ backgroundColor: "var(--color-bg-secondary)" }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest mb-2" style={{ color: "var(--color-accent)" }}>ENCUÉNTRANOS</p>
          <h2 className="text-2xl font-medium mb-8">Ubicación y horarios</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div>
              <p className="font-medium text-lg mb-4">Blade & Co. — Saltillo</p>
              <p className="mb-1">Av. Venustiano Carranza 300, Col. Centro</p>
              <p className="mb-6">Saltillo, Coahuila</p>
              <div className="flex flex-col gap-2 mb-6">
                {horarios.map((h) => (
                  <div key={h.dia} className="flex justify-between text-sm" style={{ borderBottom: "1px solid var(--color-border)", paddingBottom: 8 }}>
                    <span style={{ color: "var(--color-text-muted)" }}>{h.dia}</span>
                    <span style={{ color: "var(--color-accent)" }}>{h.hora}</span>
                  </div>
                ))}
              </div>
              <a href="https://wa.me/528001234567" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "var(--color-whatsapp)" }} className="inline-flex items-center justify-center gap-2 text-white px-8 py-3 rounded-xl text-sm w-full md:w-auto">Contactar por WhatsApp</a>
            </div>
            <div className="relative rounded-2xl overflow-hidden" style={{ height: "clamp(200px, 40vw, 300px)" }}>
              <Image src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80" alt="Interior barbería" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: "#0a0a0a", color: "#666" }} className="px-6 py-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <p className="font-medium tracking-widest mb-3" style={{ color: "var(--color-accent)" }}>BLADE & CO.</p>
            <p className="text-sm">Barbería urbana moderna en el corazón de Saltillo.</p>
          </div>
          <div>
            <p className="font-medium mb-3" style={{ color: "#ffffff" }}>Horarios</p>
            <p className="text-sm">Lun–Vie: 9:00 – 20:00</p>
            <p className="text-sm">Sáb: 9:00 – 18:00</p>
            <p className="text-sm">Dom: 10:00 – 15:00</p>
          </div>
          <div>
            <p className="font-medium mb-3" style={{ color: "#ffffff" }}>Redes sociales</p>
            <div className="flex gap-4 text-sm">
              <a href="#" style={{ color: "#666" }}>Instagram</a>
              <a href="#" style={{ color: "#666" }}>Facebook</a>
              <a href="#" style={{ color: "#666" }}>TikTok</a>
            </div>
          </div>
        </div>
        <div className="max-w-5xl mx-auto border-t pt-6 text-xs text-center" style={{ borderColor: "#1a1a1a" }}>
          © 2025 Blade & Co. — Todos los derechos reservados
        </div>
      </footer>

    </main>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <button style={{ border: "1px solid var(--color-border)", color: "var(--color-text-muted)" }} className="rounded-lg px-3 py-1 text-xs">☀️ Claro</button>;
  return (
    <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} style={{ border: "1px solid var(--color-border)", color: "var(--color-text-muted)" }} className="rounded-lg px-3 py-1 text-xs transition-colors">
      {theme === "dark" ? "☀️ Claro" : "🌙 Oscuro"}
    </button>
  );
}