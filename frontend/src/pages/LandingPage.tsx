import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BrainCircuit,
  HeartPulse,
  Lock,
  Pill,
  Shield,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';
import hero3dBg from '../assets/hero-3d-bg.jpg';

const CORE_PILLARS = [
  {
    title: 'Family & Consent',
    description: 'Role-based circles with instant read or full-access revocation.',
    icon: ShieldCheck,
    color: 'text-primary bg-teal-50 border-teal-100',
  },
  {
    title: 'Care & Medicines',
    description: 'Daily dose timelines and 5-minute encrypted report links.',
    icon: Pill,
    color: 'text-amber-700 bg-amber-50 border-amber-100',
  },
  {
    title: 'Tri-Engine AI',
    description: 'Diabetes, Hypertension, and 41-disease symptom triage.',
    icon: BrainCircuit,
    color: 'text-secondary bg-indigo-50 border-indigo-100',
  },
  {
    title: '3-Second SOS',
    description: 'Privacy-first GPS emergency broadcast to family guardians.',
    icon: HeartPulse,
    color: 'text-danger bg-rose-50 border-rose-100',
  },
];

export const LandingPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 12, y: x * 12 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-teal-500 selection:text-white">
      {/* Minimal Sticky Glass Navbar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-[0_4px_20px_-10px_rgba(15,23,42,0.08)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-primary text-white flex items-center justify-center shadow-[0_6px_14px_-4px_rgba(15,118,110,0.5)]">
              <Shield className="w-4 h-4" />
            </div>
            <span className="font-bold text-base sm:text-lg text-slate-900 tracking-tight">
              Family Health Guardian
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button variant="primary" size="sm" icon={ArrowRight}>
                  Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col justify-center">
        {/* Clean Hero with 3D Interactive Card */}
        <section className="relative overflow-hidden py-14 sm:py-20 px-4 sm:px-6">
          <div
            className="absolute inset-0 -z-10 pointer-events-none"
            aria-hidden="true"
          >
            <img
              src={hero3dBg}
              alt=""
              className="w-full h-full object-cover object-center opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-surface-light/85 via-surface-light/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-surface-light/90 to-transparent" />
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Minimal Copy */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-teal-200/80 text-primary text-xs font-semibold mb-6 surface-3d">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Zero-Trust Family Health Hub</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                One Family.
                <span className="block">One Health Center.</span>
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent block mt-1">
                  One Trusted Guardian.
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Private health records, medication schedules, AI risk triage, and
                3-second GPS SOS—protected by mutual family consent.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                {isAuthenticated ? (
                  <Link to="/dashboard">
                    <Button size="lg" icon={ArrowRight} className="px-7">
                      Go to Dashboard
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/register">
                      <Button size="lg" icon={ArrowRight} className="px-7">
                        Get Started
                      </Button>
                    </Link>
                    <Link to="/login">
                      <Button variant="outline" size="lg" className="px-7">
                        Sign In
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Right: Minimal 3D Interactive Perspective Card */}
            <div className="lg:col-span-6 flex justify-center">
              <div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="w-full max-w-md perspective-1000"
              >
                <div
                  style={{
                    transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  }}
                  className="preserve-3d transition-transform duration-200 ease-out rounded-3xl bg-white/95 border border-slate-200/90 border-b-4 border-b-slate-300/80 p-7 shadow-[0_28px_60px_-18px_rgba(15,23,42,0.22),inset_0_1px_0_rgba(255,255,255,0.95)]"
                >
                  {/* Floating 3D Shield Emblem */}
                  <div
                    style={{ transform: 'translateZ(28px)' }}
                    className="flex items-center justify-between mb-6"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-primary text-white flex items-center justify-center shadow-[0_10px_20px_-6px_rgba(15,118,110,0.55)]">
                        <Shield className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          Guardian Vault
                        </p>
                        <p className="text-xs text-slate-500">
                          RLS &amp; ES256 Protected
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <Lock className="w-3 h-3" /> Active
                    </span>
                  </div>

                  {/* Three Clean Status Rows */}
                  <div
                    style={{ transform: 'translateZ(18px)' }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between rounded-2xl bg-slate-50/90 border border-slate-200/70 px-4 py-3">
                      <span className="text-xs font-semibold text-slate-700">
                        Family Consent
                      </span>
                      <span className="text-xs font-bold text-primary">
                        FULL_ACCESS
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-2xl bg-slate-50/90 border border-slate-200/70 px-4 py-3">
                      <span className="text-xs font-semibold text-slate-700">
                        Tri-Engine ML Suite
                      </span>
                      <span className="text-xs font-bold text-secondary">
                        41 Conditions
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-2xl bg-rose-50/70 border border-rose-200/70 px-4 py-3">
                      <span className="text-xs font-semibold text-slate-800">
                        Emergency SOS
                      </span>
                      <span className="text-xs font-bold text-danger">
                        3s GPS Guard
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Minimal 4-Card 3D Pillar Strip */}
        <section className="py-8 pb-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-white/95 border border-slate-200/85 border-b-2 border-b-slate-300/80 p-5 surface-3d surface-3d-hover"
                >
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-3.5 ${pillar.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-sm font-bold text-slate-900">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-slate-200/80 py-6 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span>&copy; 2026 Family Health Guardian</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/login" className="hover:text-primary transition-colors">
              Sign In
            </Link>
            <Link to="/register" className="hover:text-primary transition-colors">
              Create Account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
