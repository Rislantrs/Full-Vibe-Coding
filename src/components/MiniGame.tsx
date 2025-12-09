import React, { useRef, useEffect, useState, useCallback } from 'react'

interface GameObject {
    x: number
    y: number
    width: number
    height: number
    velocityY: number
}

interface Obstacle {
    x: number
    y: number
    width: number
    height: number
    passed: boolean
}

const GRAVITY = 0.6
const JUMP_FORCE = -12
const PLAYER_WIDTH = 30
const PLAYER_HEIGHT = 40
const OBSTACLE_WIDTH = 20
const OBSTACLE_GAP_MIN = 100
const OBSTACLE_GAP_MAX = 200
const GROUND_HEIGHT = 50
const GAME_SPEED_INITIAL = 5
const GAME_SPEED_INCREMENT = 0.001

const MiniGame: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [score, setScore] = useState(0)
    const [highScore, setHighScore] = useState(0)
    const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle')

    const gameRef = useRef({
        player: { x: 80, y: 0, width: PLAYER_WIDTH, height: PLAYER_HEIGHT, velocityY: 0 } as GameObject,
        obstacles: [] as Obstacle[],
        score: 0,
        gameSpeed: GAME_SPEED_INITIAL,
        frameCount: 0,
        groundY: 0,
        isJumping: false
    })

    const jump = useCallback(() => {
        const game = gameRef.current
        if (game.player.y >= game.groundY - game.player.height) {
            game.player.velocityY = JUMP_FORCE
            game.isJumping = true
        }
    }, [])

    const resetGame = useCallback(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const game = gameRef.current
        game.groundY = canvas.height - GROUND_HEIGHT
        game.player = {
            x: 80,
            y: game.groundY - PLAYER_HEIGHT,
            width: PLAYER_WIDTH,
            height: PLAYER_HEIGHT,
            velocityY: 0
        }
        game.obstacles = []
        game.score = 0
        game.gameSpeed = GAME_SPEED_INITIAL
        game.frameCount = 0
        game.isJumping = false
        setScore(0)
    }, [])

    const handleInput = useCallback(() => {
        if (gameState === 'idle' || gameState === 'gameover') {
            resetGame()
            setGameState('playing')
        } else if (gameState === 'playing') {
            jump()
        }
    }, [gameState, jump, resetGame])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const game = gameRef.current
        game.groundY = canvas.height - GROUND_HEIGHT
        game.player.y = game.groundY - PLAYER_HEIGHT

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.code === 'Space' || e.code === 'ArrowUp') {
                e.preventDefault()
                handleInput()
            }
        }

        const handleClick = () => handleInput()

        window.addEventListener('keydown', handleKeyDown)
        canvas.addEventListener('click', handleClick)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            canvas.removeEventListener('click', handleClick)
        }
    }, [handleInput])

    useEffect(() => {
        if (gameState !== 'playing') return

        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const game = gameRef.current
        let animationId: number

        const spawnObstacle = () => {
            const height = 25 + Math.random() * 40
            game.obstacles.push({
                x: canvas.width,
                y: game.groundY - height,
                width: OBSTACLE_WIDTH,
                height: height,
                passed: false
            })
        }

        const checkCollision = (player: GameObject, obstacle: Obstacle): boolean => {
            return (
                player.x < obstacle.x + obstacle.width &&
                player.x + player.width > obstacle.x &&
                player.y < obstacle.y + obstacle.height &&
                player.y + player.height > obstacle.y
            )
        }

        const drawPlayer = () => {
            // Simple square player
            ctx.fillStyle = '#0a0a0a'
            ctx.fillRect(game.player.x, game.player.y, game.player.width, game.player.height)

            // Eye
            ctx.fillStyle = '#3b82f6'
            ctx.fillRect(game.player.x + 8, game.player.y + 10, game.player.width - 16, 6)
        }

        const drawObstacle = (obstacle: Obstacle) => {
            ctx.fillStyle = '#64748b'
            ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height)
        }

        const drawGround = () => {
            ctx.strokeStyle = '#e2e8f0'
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(0, game.groundY)
            ctx.lineTo(canvas.width, game.groundY)
            ctx.stroke()
        }

        const drawScore = () => {
            ctx.font = '16px Inter'
            ctx.fillStyle = '#64748b'
            ctx.fillText(`Score: ${game.score}`, 20, 30)
        }

        const gameLoop = () => {
            // Clear
            ctx.fillStyle = '#ffffff'
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            // Update player
            game.player.velocityY += GRAVITY
            game.player.y += game.player.velocityY

            // Ground collision
            if (game.player.y >= game.groundY - game.player.height) {
                game.player.y = game.groundY - game.player.height
                game.player.velocityY = 0
                game.isJumping = false
            }

            // Spawn obstacles
            game.frameCount++
            const spawnInterval = Math.floor((OBSTACLE_GAP_MIN + Math.random() * (OBSTACLE_GAP_MAX - OBSTACLE_GAP_MIN)) / game.gameSpeed * 10)
            if (game.frameCount % spawnInterval === 0) {
                spawnObstacle()
            }

            // Update obstacles
            game.obstacles = game.obstacles.filter(obs => {
                obs.x -= game.gameSpeed

                // Check collision
                if (checkCollision(game.player, obs)) {
                    setGameState('gameover')
                    setHighScore(prev => Math.max(prev, game.score))
                    return false
                }

                // Score
                if (!obs.passed && obs.x + obs.width < game.player.x) {
                    obs.passed = true
                    game.score++
                    setScore(game.score)
                }

                return obs.x + obs.width > 0
            })

            // Increase speed
            game.gameSpeed += GAME_SPEED_INCREMENT

            // Draw
            drawGround()
            game.obstacles.forEach(drawObstacle)
            drawPlayer()
            drawScore()

            if (gameState === 'playing') {
                animationId = requestAnimationFrame(gameLoop)
            }
        }

        gameLoop()

        return () => {
            cancelAnimationFrame(animationId)
        }
    }, [gameState])

    // Draw idle/gameover screen
    useEffect(() => {
        if (gameState === 'playing') return

        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const game = gameRef.current
        game.groundY = canvas.height - GROUND_HEIGHT

        // Clear
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // Draw ground
        ctx.strokeStyle = '#e2e8f0'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(0, game.groundY)
        ctx.lineTo(canvas.width, game.groundY)
        ctx.stroke()

        // Draw player
        ctx.fillStyle = '#0a0a0a'
        ctx.fillRect(80, game.groundY - PLAYER_HEIGHT, PLAYER_WIDTH, PLAYER_HEIGHT)
        ctx.fillStyle = '#3b82f6'
        ctx.fillRect(88, game.groundY - PLAYER_HEIGHT + 10, PLAYER_WIDTH - 16, 6)

        // Text
        ctx.textAlign = 'center'

        if (gameState === 'idle') {
            ctx.font = '600 24px Space Grotesk'
            ctx.fillStyle = '#0a0a0a'
            ctx.fillText('Mini Runner', canvas.width / 2, canvas.height / 2 - 20)
            ctx.font = '14px Inter'
            ctx.fillStyle = '#64748b'
            ctx.fillText('Press SPACE or Click to Start', canvas.width / 2, canvas.height / 2 + 10)
        } else {
            ctx.font = '600 24px Space Grotesk'
            ctx.fillStyle = '#0a0a0a'
            ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2 - 20)
            ctx.font = '16px Inter'
            ctx.fillStyle = '#3b82f6'
            ctx.fillText(`Score: ${score}`, canvas.width / 2, canvas.height / 2 + 10)
            ctx.font = '14px Inter'
            ctx.fillStyle = '#64748b'
            ctx.fillText('Press SPACE or Click to Restart', canvas.width / 2, canvas.height / 2 + 35)
        }
        ctx.textAlign = 'left'
    }, [gameState, score])

    return (
        <section id="game">
            <h2 className="section-title">Play Game</h2>
            <p className="section-subtitle">
                A quick break — try this simple runner game
            </p>

            <div className="container">
                <div className="game-container">
                    <div className="game-score">
                        High Score: {highScore}
                    </div>

                    <canvas
                        ref={canvasRef}
                        width={700}
                        height={250}
                        className="game-canvas"
                        style={{ maxWidth: '100%', cursor: 'pointer' }}
                    />

                    <p className="game-instructions">
                        Press <strong>SPACE</strong> or <strong>Click</strong> to jump. Avoid obstacles and get high scores!
                    </p>
                </div>
            </div>
        </section>
    )
}

export default MiniGame
