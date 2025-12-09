import React from 'react'

interface Project {
    title: string
    description: string
    image: string
    tech: string[]
}

const projects: Project[] = [
    {
        title: 'Neon Drift Racing',
        description: 'A futuristic racing game with smooth drift mechanics. Race through neon-lit city streets.',
        image: '🏎️',
        tech: ['Unity', 'C#', 'Blender']
    },
    {
        title: 'Shadow Protocol',
        description: 'Stealth action game with hacking mechanics. Infiltrate corporations and uncover conspiracies.',
        image: '🕵️',
        tech: ['Unreal Engine', 'C++', 'Blueprint']
    },
    {
        title: 'Pixel Survivors',
        description: 'Roguelike survival with pixel art aesthetic. Survive endless waves and upgrade your character.',
        image: '⚔️',
        tech: ['Godot', 'GDScript', 'Aseprite']
    },
    {
        title: 'Mecha Arena',
        description: 'Multiplayer arena battle with customizable mechas. Build, fight, and dominate.',
        image: '🤖',
        tech: ['Unity', 'Photon', 'C#']
    },
    {
        title: 'Void Explorer',
        description: 'Space exploration with procedural generation. Discover alien worlds and ancient artifacts.',
        image: '🚀',
        tech: ['Unreal Engine', 'C++', 'Houdini']
    },
    {
        title: 'Rhythm Hacker',
        description: 'Rhythm game with a hacking twist. Sync with the beat to break through firewalls.',
        image: '🎵',
        tech: ['Unity', 'FMOD', 'C#']
    }
]

const Projects: React.FC = () => {
    return (
        <section id="projects">
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">
                A selection of games I've worked on
            </p>

            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '24px'
            }}>
                {projects.map((project, index) => (
                    <div key={index} className="project-card">
                        <div style={{
                            height: '180px',
                            background: 'var(--bg-secondary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '4rem',
                            borderBottom: '1px solid var(--border-light)'
                        }}>
                            {project.image}
                        </div>

                        <div className="project-card-content">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>

                            <div className="tech-stack">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="tech-tag">{tech}</span>
                                ))}
                            </div>

                            <div style={{ marginTop: '20px' }}>
                                <button className="btn" style={{
                                    fontSize: '0.8rem',
                                    padding: '10px 20px'
                                }}>
                                    View Project →
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Projects
