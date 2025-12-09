import React from 'react'

interface Skill {
    name: string
    level: number
}

const skillCategories = [
    {
        title: 'Game Engines',
        icon: '🎮',
        skills: [
            { name: 'Unity', level: 95 },
            { name: 'Unreal Engine', level: 85 },
            { name: 'Godot', level: 75 }
        ]
    },
    {
        title: 'Programming',
        icon: '💻',
        skills: [
            { name: 'C#', level: 90 },
            { name: 'C++', level: 80 },
            { name: 'Python', level: 85 },
            { name: 'JavaScript/TypeScript', level: 88 }
        ]
    },
    {
        title: 'Art & Design',
        icon: '🎨',
        skills: [
            { name: 'Blender', level: 80 },
            { name: 'Photoshop', level: 85 },
            { name: 'Aseprite', level: 90 }
        ]
    }
]

const SkillBar: React.FC<{ skill: Skill }> = ({ skill }) => {
    return (
        <div style={{ marginBottom: '20px' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '8px'
            }}>
                <span style={{
                    fontSize: '0.875rem',
                    color: 'var(--text-primary)',
                    fontWeight: '500'
                }}>
                    {skill.name}
                </span>
                <span style={{
                    fontSize: '0.875rem',
                    color: 'var(--text-muted)'
                }}>
                    {skill.level}%
                </span>
            </div>
            <div className="skill-bar">
                <div
                    className="skill-bar-fill"
                    style={{ width: `${skill.level}%` }}
                />
            </div>
        </div>
    )
}

const Skills: React.FC = () => {
    return (
        <section id="skills" style={{ background: 'var(--bg-secondary)' }}>
            <h2 className="section-title">Skills</h2>
            <p className="section-subtitle">
                Technologies and tools I work with
            </p>

            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '24px'
            }}>
                {skillCategories.map((category, index) => (
                    <div key={index} className="card">
                        <h3 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.125rem',
                            marginBottom: '24px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            color: 'var(--text-primary)'
                        }}>
                            <span style={{ fontSize: '1.5rem' }}>{category.icon}</span>
                            {category.title}
                        </h3>

                        {category.skills.map((skill, i) => (
                            <SkillBar key={i} skill={skill} />
                        ))}
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Skills
