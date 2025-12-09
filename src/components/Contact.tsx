import React, { useState } from 'react'

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        alert('Message sent! (Demo mode)')
        setFormData({ name: '', email: '', message: '' })
    }

    const socialLinks = [
        { name: 'GitHub', icon: '💻', url: '#' },
        { name: 'LinkedIn', icon: '💼', url: '#' },
        { name: 'Twitter', icon: '🐦', url: '#' },
        { name: 'Discord', icon: '🎮', url: '#' },
        { name: 'Itch.io', icon: '🕹️', url: '#' }
    ]

    return (
        <section id="contact" style={{ background: 'var(--bg-secondary)' }}>
            <h2 className="section-title">Contact</h2>
            <p className="section-subtitle">
                Let's work together on your next project
            </p>

            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '48px'
            }}>
                {/* Contact Form */}
                <div className="card">
                    <h3 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.125rem',
                        marginBottom: '24px',
                        color: 'var(--text-primary)'
                    }}>
                        Send a Message
                    </h3>

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '0.875rem',
                                fontWeight: '500',
                                marginBottom: '8px',
                                color: 'var(--text-secondary)'
                            }}>
                                Name
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px 16px',
                                    background: 'var(--bg-primary)',
                                    border: '1px solid var(--border-light)',
                                    borderRadius: '4px',
                                    color: 'var(--text-primary)',
                                    fontSize: '0.9375rem',
                                    transition: 'border-color 0.2s ease'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '0.875rem',
                                fontWeight: '500',
                                marginBottom: '8px',
                                color: 'var(--text-secondary)'
                            }}>
                                Email
                            </label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px 16px',
                                    background: 'var(--bg-primary)',
                                    border: '1px solid var(--border-light)',
                                    borderRadius: '4px',
                                    color: 'var(--text-primary)',
                                    fontSize: '0.9375rem',
                                    transition: 'border-color 0.2s ease'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '24px' }}>
                            <label style={{
                                display: 'block',
                                fontSize: '0.875rem',
                                fontWeight: '500',
                                marginBottom: '8px',
                                color: 'var(--text-secondary)'
                            }}>
                                Message
                            </label>
                            <textarea
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                required
                                rows={4}
                                style={{
                                    width: '100%',
                                    padding: '12px 16px',
                                    background: 'var(--bg-primary)',
                                    border: '1px solid var(--border-light)',
                                    borderRadius: '4px',
                                    color: 'var(--text-primary)',
                                    fontSize: '0.9375rem',
                                    resize: 'vertical',
                                    transition: 'border-color 0.2s ease'
                                }}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                            Send Message
                        </button>
                    </form>
                </div>

                {/* Social Links */}
                <div>
                    <div className="card" style={{ marginBottom: '24px' }}>
                        <h3 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.125rem',
                            marginBottom: '24px',
                            color: 'var(--text-primary)'
                        }}>
                            Connect
                        </h3>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
                            gap: '12px'
                        }}>
                            {socialLinks.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.url}
                                    style={{
                                        padding: '16px',
                                        textAlign: 'center',
                                        textDecoration: 'none',
                                        background: 'var(--bg-secondary)',
                                        borderRadius: '4px',
                                        transition: 'all 0.2s ease'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'var(--primary)'
                                        e.currentTarget.style.color = 'var(--text-inverse)'
                                        const span = e.currentTarget.querySelector('span:last-child') as HTMLElement
                                        if (span) span.style.color = 'var(--text-inverse)'
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'var(--bg-secondary)'
                                        const span = e.currentTarget.querySelector('span:last-child') as HTMLElement
                                        if (span) span.style.color = 'var(--text-secondary)'
                                    }}
                                >
                                    <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '8px' }}>
                                        {link.icon}
                                    </span>
                                    <span style={{
                                        fontSize: '0.75rem',
                                        color: 'var(--text-secondary)',
                                        fontWeight: '500'
                                    }}>
                                        {link.name}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Status */}
                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px'
                        }}>
                            <span style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: '#22c55e'
                            }}></span>
                            <span style={{
                                fontSize: '0.875rem',
                                color: 'var(--text-secondary)',
                                fontWeight: '500'
                            }}>
                                Available for hire
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
