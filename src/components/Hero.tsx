import React from 'react'

const Hero: React.FC = () => {
    return (
        <section id="home" style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            paddingTop: '80px'
        }}>
            <p style={{
                fontSize: '0.875rem',
                fontWeight: '500',
                color: 'var(--text-secondary)',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginBottom: '16px'
            }}>
                Game Developer
            </p>

            <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 8vw, 5rem)',
                fontWeight: '600',
                color: 'var(--text-primary)',
                marginBottom: '24px',
                lineHeight: '1.1'
            }}>
                Hi, I'm a<br />
                <span style={{ color: 'var(--accent)' }}>Game Developer</span>
            </h1>

            <p style={{
                maxWidth: '500px',
                fontSize: '1.125rem',
                color: 'var(--text-secondary)',
                marginBottom: '40px',
                lineHeight: '1.7'
            }}>
                Creating immersive gaming experiences through clean code
                and thoughtful design. Building worlds, one pixel at a time.
            </p>

            <div style={{ display: 'flex', gap: '16px' }}>
                <a href="#projects" className="btn btn-primary">View Projects</a>
                <a href="#contact" className="btn">Get in Touch</a>
            </div>

            {/* Scroll Indicator */}
            <div style={{
                position: 'absolute',
                bottom: '40px',
                opacity: 0.4
            }}>
                <span style={{
                    display: 'block',
                    width: '24px',
                    height: '40px',
                    border: '2px solid var(--text-secondary)',
                    borderRadius: '12px',
                    position: 'relative'
                }}>
                    <span style={{
                        display: 'block',
                        width: '4px',
                        height: '8px',
                        background: 'var(--text-secondary)',
                        borderRadius: '2px',
                        position: 'absolute',
                        top: '8px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        animation: 'scroll 2s infinite'
                    }}></span>
                </span>
            </div>

            <style>{`
        @keyframes scroll {
          0%, 100% { opacity: 1; top: 8px; }
          50% { opacity: 0.3; top: 20px; }
        }
      `}</style>
        </section>
    )
}

export default Hero
