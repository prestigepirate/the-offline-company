'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Generate stars only on client side to avoid hydration mismatch
const generateStars = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    width: 1 + Math.random() * 1.5,
    height: 1 + Math.random() * 1.5,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 3,
  }));
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [stars, setStars] = useState<{ id: number; left: number; top: number; width: number; height: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    setStars(generateStars(40));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', email);
    // Handle login logic here
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Subtle scanline overlay */}
      <div className="absolute inset-0 pointer-events-none z-50" style={{
        background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 2px)',
      }} />

      {/* Film grain overlay */}
      <div className="absolute inset-0 pointer-events-none z-40 film-grain" />

      {/* Subtle space stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute bg-white rounded-full star-twinkle"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.width}px`,
              height: `${star.height}px`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Single shooting star */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
        <div className="shooting-star" />
      </div>

      {/* Login form */}
      <div className="relative z-30 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-md px-6">
          <div className="terminal-window rounded-lg p-8">
            {/* Terminal header */}
            <div className="flex items-center gap-2 mb-8 pb-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.3)' }}>
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-4 text-xs tracking-widest" style={{ color: '#fff', textShadow: '0 0 10px rgba(255,255,255,0.5)' }}>
                SECURE LOGIN
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  className="block text-xs tracking-widest mb-2"
                  style={{ color: '#fff', textShadow: '0 0 8px rgba(255,255,255,0.4)' }}
                >
                  CLIENT ID
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border px-4 py-3 font-mono text-sm focus:outline-none"
                  style={{
                    borderColor: 'rgba(255,255,255,0.3)',
                    color: '#fff',
                    boxShadow: '0 0 15px rgba(255,255,255,0.1)',
                  }}
                  placeholder="ENTER CLIENT ID"
                  required
                />
              </div>

              <div>
                <label
                  className="block text-xs tracking-widest mb-2"
                  style={{ color: '#fff', textShadow: '0 0 8px rgba(255,255,255,0.4)' }}
                >
                  ACCESS KEY
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent border px-4 py-3 font-mono text-sm focus:outline-none"
                  style={{
                    borderColor: 'rgba(255,255,255,0.3)',
                    color: '#fff',
                    boxShadow: '0 0 15px rgba(255,255,255,0.1)',
                  }}
                  placeholder="ENTER ACCESS KEY"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full cyber-button py-4 font-mono text-sm font-bold tracking-widest border mt-8"
                style={{
                  borderColor: 'rgba(255,255,255,0.5)',
                  color: '#fff',
                  backgroundColor: 'transparent',
                  textShadow: '0 0 10px rgba(255,255,255,0.5)',
                  boxShadow: '0 0 20px rgba(255,255,255,0.2)',
                }}
              >
                AUTHENTICATE
              </button>
            </form>

            {/* Back link */}
            <div className="mt-6 text-center">
              <a
                href="/index.html"
                className="text-xs tracking-widest hover:underline cursor-pointer"
                style={{ color: 'rgba(255,255,255,0.6)', textShadow: '0 0 8px rgba(255,255,255,0.3)' }}
              >
                ← RETURN TO MAIN
              </a>
            </div>
          </div>

          {/* Project credit */}
          <div className="mt-8 text-center">
            <p
              className="text-xs tracking-[0.3em]"
              style={{ color: 'rgba(255,255,255,0.4)', textShadow: '0 0 10px rgba(255,255,255,0.2)' }}
            >
              A SYNCINGSHIPS PROJECT
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
