import React from 'react'
import "../auth.form.scss"

export const BrandMark = ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <rect width="64" height="64" rx="16" fill="#fff" />
        <path d="M35.5 10 17 36h12.5L27 54l20-27H34.5z" fill="#241812" />
    </svg>
)

// Lightweight hand-built dune scene (no image download, ~2 KB)
const DuneArt = () => (
    <svg className="auth-art__svg" viewBox="0 0 560 810" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#5b4434" />
                <stop offset="0.45" stopColor="#9a7a5e" />
                <stop offset="0.6" stopColor="#b8987a" />
            </linearGradient>
            <radialGradient id="cloudA" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#3f2f24" stopOpacity="0.75" />
                <stop offset="1" stopColor="#3f2f24" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#e8cfb3" stopOpacity="0.8" />
                <stop offset="1" stopColor="#e8cfb3" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="d1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#7c5a40" />
                <stop offset="1" stopColor="#4a3122" />
            </linearGradient>
            <linearGradient id="d2" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#9b7353" />
                <stop offset="0.55" stopColor="#6d4b33" />
                <stop offset="1" stopColor="#3d281b" />
            </linearGradient>
            <linearGradient id="d3" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0" stopColor="#b08766" />
                <stop offset="0.5" stopColor="#7a5439" />
                <stop offset="1" stopColor="#40291b" />
            </linearGradient>
            <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0.45" stopColor="#1c120c" stopOpacity="0" />
                <stop offset="1" stopColor="#1c120c" stopOpacity="0.92" />
            </linearGradient>
        </defs>
        <rect width="560" height="810" fill="url(#sky)" />
        <ellipse cx="300" cy="250" rx="260" ry="70" fill="url(#glow)" />
        <ellipse cx="120" cy="90" rx="220" ry="70" fill="url(#cloudA)" />
        <ellipse cx="430" cy="60" rx="240" ry="60" fill="url(#cloudA)" />
        <ellipse cx="300" cy="170" rx="200" ry="40" fill="url(#cloudA)" />
        <path d="M0 330c60-14 110-6 160 4s110 8 170-6 120-10 230 2v480H0z" fill="#5e4231" />
        <path d="M0 390c80 10 150 40 230 34s140-50 210-48 90 18 120 26v408H0z" fill="url(#d1)" />
        <path d="M0 470c70-26 160-40 250-16s140 66 220 70 70-8 90-14v300H0z" fill="url(#d2)" />
        <path d="M0 560c40-30 120-60 230-44 90 14 120 70 200 84s90-6 130-14v224H0z" fill="url(#d3)" />
        <path d="M60 640c50-40 130-70 220-58" fill="none" stroke="#c9a585" strokeOpacity="0.35" strokeWidth="3" />
        <rect width="560" height="810" fill="url(#shade)" />
    </svg>
)

const AuthLayout = ({ title, subtitle, artTitle, artText, children }) => (
    <main className="auth-page">
        <div className="auth-shell">
            <section className="auth-art" aria-label="clever">
                <DuneArt />
                <div className="auth-art__brand">
                    <BrandMark />
                    <span>clever</span>
                </div>
                <div className="auth-art__copy">
                    <p className="auth-art__title">{artTitle}</p>
                    <p className="auth-art__text">{artText}</p>
                </div>
            </section>

            <section className="auth-form">
                <div className="form-container">
                    <div className="auth-form__mobile-brand">
                        <BrandMark size={32} />
                        <span>clever</span>
                    </div>
                    <header>
                        <h1>{title}</h1>
                        <p className="auth-form__subtitle">{subtitle}</p>
                    </header>
                    {children}
                </div>
            </section>
        </div>
    </main>
)

export default AuthLayout
