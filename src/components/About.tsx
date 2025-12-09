import React from 'react'

const About: React.FC = () => {
    return (
        <section id="about" style={{ background: 'var(--bg-secondary)' }}>
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">
                A passionate game developer focused on creating memorable experiences
            </p>

            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '48px',
                alignItems: 'center'
            }}>
                {/* Avatar */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        width: '200px',
                        height: '200px',
                        margin: '0 auto',
                        borderRadius: '50%',
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-light)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '4rem'
                    }}>
                        🎮
                    </div>
                </div>

                {/* Bio */}
                <div>
                    <p style={{
                        fontSize: '1.0625rem',
                        lineHeight: '1.8',
                        color: 'var(--text-secondary)',
                        marginBottom: '32px'
                    }}>
                        I'm a game developer with a passion for creating unique and engaging
                        gaming experiences. With a background in both programming and digital art,
                        I combine technology with creativity to build immersive virtual worlds.
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '24px',
                        textAlign: 'center'
                    }}>
                        <div className="card" style={{ padding: '24px' }}>
                            <span style={{
                                fontSize: '2rem',
                                fontFamily: 'var(--font-display)',
                                fontWeight: '600',
                                color: 'var(--text-primary)'
                            }}>5+</span>
                            <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '0.875rem' }}>
                                Years Experience
                            </p>
                        </div>
                        <div className="card" style={{ padding: '24px' }}>
                            <span style={{
                                fontSize: '2rem',
                                fontFamily: 'var(--font-display)',
                                fontWeight: '600',
                                color: 'var(--text-primary)'
                            }}>20+</span>
                            <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '0.875rem' }}>
                                Projects
                            </p>
                        </div>
                        <div className="card" style={{ padding: '24px' }}>
                            <span style={{
                                fontSize: '2rem',
                                fontFamily: 'var(--font-display)',
                                fontWeight: '600',
                                color: 'var(--text-primary)'
                            }}>∞</span>
                            <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '0.875rem' }}>
                                Creativity
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
