// @ts-nocheck
"use client";
import { motion, type Variants } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import type { ThreeElements } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useRef, useEffect } from "react";
import * as THREE from "three";
import {
  ArrowRight,
  Brain,
  Cpu,
  Radar,
  Route,
  ShieldCheck,
  Sparkles as SparklesIcon,
  TrafficCone,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Access.css";

// Augment JSX for R3F elements
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

function HeroScene() {
  const ring = useRef<THREE.Mesh>(null!);
  const sphere = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (ring.current) ring.current.rotation.z = state.clock.getElapsedTime() * 0.25;
    if (sphere.current)
      sphere.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.2) * 0.15;
  });
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 3, 4]} intensity={1.5} />
      <pointLight position={[-3, -2, 2]} intensity={2} color="#0074FF" />
      {/* Stars are less visible on white, so we use Sparkles for a subtle depth effect */}
      <Sparkles count={100} scale={10} size={2} speed={0.4} color="#0074FF" opacity={0.3} />
      <Float speed={1.5} rotationIntensity={1.2} floatIntensity={1.4}>
        <mesh ref={ring} position={[0.3, 0.2, 0]}>
          <torusGeometry args={[1.3, 0.08, 16, 100]} />
          <meshStandardMaterial color="#0074FF" emissive="#0074FF" emissiveIntensity={0.4} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={1.1} floatIntensity={1.1}>
        <mesh ref={sphere} position={[-1.8, -0.6, -0.5]}>
          <icosahedronGeometry args={[0.6, 1]} />
          <meshStandardMaterial color="#00c2ff" emissive="#00c2ff" emissiveIntensity={0.5} />
        </mesh>
      </Float>
      <mesh position={[0, -1.7, -1.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#f8f9fa" transparent opacity={0.3} />
      </mesh>
    </>
  );
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.7, ease: "easeOut" as const },
  }),
};

const features = [
  {
    icon: <Radar className="h-5 w-5" />,
    title: "Real-time intelligence",
    text: "Live traffic, GPS, and user reports are fused to detect congestion, hazards, and disruptions quickly.",
  },
  {
    icon: <Route className="h-5 w-5" />,
    title: "Predictive routing",
    text: "Safer paths are recommended using historical patterns, current conditions, and anomaly detection.",
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Safety alerts",
    text: "Drivers get voice-ready alerts for checkpoints, risky zones, poor roads, and urgent incidents.",
  },
  {
    icon: <Cpu className="h-5 w-5" />,
    title: "GPU acceleration",
    text: "Low-latency training and inference pipelines support high-scale road intelligence workloads.",
  },
];

const nvidia = [
  "NVIDIA NeMo for natural language interaction and hands-free driving assistance.",
  "TensorRT for optimized, ultra-low-latency model inference.",
  "Triton Inference Server for scalable production deployment.",
  "CUDA for accelerated parallel processing and training.",
];

const useCases = [
  {
    title: "Drivers",
    text: "Get alerts, road risk signals, and the fastest safe route in real time.",
    icon: <TrafficCone className="h-5 w-5" />,
  },
  {
    title: "Fleet ops",
    text: "Improve ETA accuracy, route efficiency, and operational safety.",
    icon: <Route className="h-5 w-5" />,
  },
  {
    title: "Safety teams",
    text: "Monitor traffic patterns, hazards, and enforcement-risk regions.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    title: "AI control",
    text: "Use natural language queries for road conditions and route updates.",
    icon: <Brain className="h-5 w-5" />,
  },
];

const stack = [
  "Next.js App Router",
  "React",
  "Framer Motion",
  "React Three Fiber",
  "Node.js APIs",
];

function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="access-section-title-wrap">
      <p className="access-eyebrow">{eyebrow}</p>
      <h2 className="access-h2">{title}</h2>
      <p className="access-p-sub">{text}</p>
    </div>
  );
}

export default function Access() {
  useEffect(() => {
    document.body.style.background = '#ffffff';
    return () => { document.body.style.background = ''; };
  }, []);

  return (
    <main className="access-main">
      <section className="access-hero">
        {/* Background effects */}
        <div className="access-hero-bg-gradient" />
        <div className="access-hero-grid-overlay" />

        <div className="access-container access-hero-content">
          {/* LEFT SIDE */}
          <motion.div initial="hidden" animate="show" variants={fadeUp} style={{ position: 'relative', zIndex: 10 }}>
            <motion.div
              custom={0.05}
              variants={fadeUp}
              className="access-badge"
            >
              <SparklesIcon className="h-4 w-4" />
              NerixaAI — Smart Road & Traffic Intelligence Platform
            </motion.div>
            <motion.h1
              custom={0.12}
              variants={fadeUp}
              className="access-h1"
            >
              Smarter Roads.
              <br />
              Safer Journeys.
              <br />
              Zero Surprises.
            </motion.h1>
            <motion.p
              custom={0.18}
              variants={fadeUp}
              className="access-p-hero"
            >
              AI-powered road intelligence for real-time alerts, predictive analytics, hands-free
              interaction, and safer navigation at scale.
            </motion.p>
            <motion.div custom={0.24} variants={fadeUp} className="access-btn-group">
              <a href="https://app.nerixaai.com/" target="_blank" rel="noopener noreferrer" className="access-btn-primary">
                Join the Waitlist
                <ArrowRight className="h-4 w-4" style={{ marginLeft: '4px' }} />
              </a>
            </motion.div>
            <motion.div
              custom={0.3}
              variants={fadeUp}
              className="access-card-grid"
            >
              {[
                ["Live alerts", "Real-time"],
                ["Route safety", "Predictive"],
                ["Voice control", "Hands-free"],
                ["GPU stack", "NVIDIA-ready"],
              ].map(([title, sub]) => (
                <div
                  key={title}
                  className="access-mini-card"
                >
                  <div className="access-mini-card-title">{title}</div>
                  <div className="access-mini-card-sub">{sub}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
          {/* RIGHT SIDE */}
          <div style={{ position: 'relative', height: '520px' }}>
            <div style={{ position: 'absolute', inset: 0 }}>
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                 <HeroScene />
              </Canvas>
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="access-nvidia-subcard"
              style={{ position: 'absolute', left: '2.5rem', top: '2.5rem', backgroundColor: '#fff', backdropFilter: 'blur(12px)', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}
            >
              <p style={{ fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.25em', color: 'rgba(0,0,0,0.4)' }}>Secure node</p>
              <p style={{ marginTop: '0.5rem', fontSize: '1.5rem', fontWeight: 800, color: '#000' }}>Online</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="access-badge"
              style={{ position: 'absolute', bottom: '2.5rem', right: '2.5rem', margin: 0, backgroundColor: '#0074FF', color: '#fff' }}
            >
              H100 Ready
            </motion.div>
          </div>
        </div>
      </section>
      <section className="access-section">
        <div className="access-container">
          <SectionTitle
            eyebrow="Platform capabilities"
            title="Built for drivers, fleets, and real-time road awareness."
            text="The platform blends live data ingestion, predictive models, and secure AI delivery to keep journeys safer and more efficient."
          />
          <div className="access-grid-4">
            {features.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                className="access-feature-card"
              >
                <div className="access-feature-icon">
                  {item.icon}
                </div>
                <h3 className="access-feature-title">{item.title}</h3>
                <p className="access-feature-text">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="access-section">
        <div className="access-container access-nvidia-grid">
          <div>
            <SectionTitle
              eyebrow="NVIDIA integration"
              title="AI acceleration for low-latency road intelligence."
              text="NerixaAI integrates NVIDIA tools to support natural language interaction, optimized inference, scalable deployment, and accelerated training for traffic analytics."
            />
            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {nvidia.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  className="access-nvidia-item"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="access-nvidia-visual-wrap"
          >
            <div className="access-glow-bg" />
            <div className="access-nvidia-card">
              <div className="access-nvidia-subgrid">
                {[
                  ["NeMo", "Voice-based assistance"],
                  ["TensorRT", "Optimized inference"],
                  ["Triton", "Scalable model serving"],
                  ["CUDA", "Accelerated processing"],
                ].map(([title, subtitle]) => (
                  <motion.div key={title} whileHover={{ y: -5 }} className="access-nvidia-subcard">
                    <h4>{title}</h4>
                    <p>{subtitle}</p>
                  </motion.div>
                ))}
              </div>
              <div className="access-gpu-promo">
                <p className="access-promo-title">GPU strategy</p>
                <p className="access-promo-big">Applying for NVIDIA H100 Tensor Core GPU credits</p>
                <p className="access-promo-text">
                  This supports real-time analytics, predictive routing, and large-scale traffic intelligence at production speed.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="access-section">
        <div className="access-container">
          <div style={{ display: 'grid', gap: '2.5rem' }}>
            <SectionTitle
              eyebrow="Use cases"
              title="Designed for practical road intelligence workflows."
              text="The platform supports personal navigation, fleet management, and road-risk analysis with a consistent AI-driven interface."
            />
            <div className="access-grid-4">
              {useCases.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.08, duration: 0.6 }}
                  whileHover={{ y: -6 }}
                  className="access-feature-card"
                >
                  <div className="access-feature-icon">
                    {item.icon}
                  </div>
                  <h3 className="access-feature-title">{item.title}</h3>
                  <p className="access-feature-text">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="access-section">
        <div className="access-container">
          <SectionTitle
            eyebrow="Technology stack"
            title="Built with a modern, scalable web and AI stack."
            text="The interface and backend are designed to stay fast, modular, and easy to extend."
          />
          <div className="access-grid-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {stack.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.06, duration: 0.5 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="access-feature-card"
                style={{ height: 'auto', display: 'flex', alignItems: 'center' }}
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: '5rem 1.5rem' }}>
        <div className="access-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="access-waitlist-card"
          >
            <div className="access-waitlist-glow" />
            <div className="access-waitlist-content">
              <div>
                <p className="access-eyebrow" style={{ color: '#0074FF' }}>Join the waitlist</p>
                <h2 className="access-h2" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>Get early access to NerixaAI.</h2>
                <p className="access-p-sub" style={{ maxWidth: '42rem' }}>
                  Be first to explore AI-powered road intelligence, live alerts, predictive navigation, and secure NVIDIA-accelerated infrastructure.
                </p>
              </div>
              <div className="access-waitlist-form">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="access-waitlist-input"
                />
                <Link className="access-btn-primary" style={{ padding: '0.75rem 2rem' }} to="/#contact">
                  Request Access
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
