// game.js
document.addEventListener('DOMContentLoaded', function() {
    // Game constants and variables
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const restartBtn = document.getElementById('restartBtn');
    const gameOverScreen = document.getElementById('gameOver');
    const scoreElement = document.getElementById('score');
    const livesElement = document.getElementById('lives');
    const levelElement = document.getElementById('level');
    const finalScoreElement = document.getElementById('finalScore');
    
    // Mobile controls
    const leftBtn = document.getElementById('leftBtn');
    const rightBtn = document.getElementById('rightBtn');
    const shootBtn = document.getElementById('shootBtn');
    
    // Power-up elements
    const rapidFireElement = document.getElementById('rapidFire');
    const shieldElement = document.getElementById('shield');
    const multiShotElement = document.getElementById('multiShot');
    
    // Set canvas dimensions
    function resizeCanvas() {
        const gameArea = canvas.parentElement;
        canvas.width = gameArea.clientWidth;
        canvas.height = gameArea.clientHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Create stars background
    function createStars() {
        const starsContainer = document.getElementById('stars');
        starsContainer.innerHTML = '';
        
        for (let i = 0; i < 100; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.width = Math.random() * 2 + 'px';
            star.style.height = star.style.width;
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.opacity = Math.random() * 0.7 + 0.3;
            star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite alternate`;
            starsContainer.appendChild(star);
        }
    }
    
    // Add twinkle animation for stars
    const style = document.createElement('style');
    style.textContent = `
        @keyframes twinkle {
            0% { opacity: 0.3; }
            100% { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    // Game state
    let game = {
        running: false,
        paused: false,
        score: 0,
        lives: 3,
        level: 1,
        player: {
            x: 0,
            y: 0,
            width: 50,
            height: 40,
            speed: 7,
            color: '#4fc3f7'
        },
        bullets: [],
        enemies: [],
        powerUps: [],
        explosions: [],
        keys: {},
        lastShot: 0,
        shotDelay: 500, // ms between shots
        enemySpawnRate: 1000, // ms between enemy spawns
        lastEnemySpawn: 0,
        // Power-up states
        powerUpsActive: {
            rapidFire: false,
            shield: false,
            multiShot: false
        },
        powerUpTimers: {
            rapidFire: 0,
            shield: 0,
            multiShot: 0
        }
    };
    
    // Initialize game
    function init() {
        game.player.x = canvas.width / 2 - game.player.width / 2;
        game.player.y = canvas.height - game.player.height - 20;
        game.bullets = [];
        game.enemies = [];
        game.powerUps = [];
        game.explosions = [];
        game.score = 0;
        game.lives = 3;
        game.level = 1;
        game.enemySpawnRate = 1000;
        
        // Reset power-ups
        Object.keys(game.powerUpsActive).forEach(key => {
            game.powerUpsActive[key] = false;
            game.powerUpTimers[key] = 0;
        });
        updatePowerUpDisplay();
        
        updateUI();
        gameOverScreen.style.display = 'none';
    }
    
    // Update UI elements
    function updateUI() {
        scoreElement.textContent = game.score;
        livesElement.textContent = game.lives;
        levelElement.textContent = game.level;
    }
    
    // Update power-up display
    function updatePowerUpDisplay() {
        rapidFireElement.classList.toggle('active', game.powerUpsActive.rapidFire);
        shieldElement.classList.toggle('active', game.powerUpsActive.shield);
        multiShotElement.classList.toggle('active', game.powerUpsActive.multiShot);
    }
    
    // Create explosion effect
    function createExplosion(x, y) {
        const explosion = {
            x: x,
            y: y,
            radius: 5,
            maxRadius: 40,
            growth: 3,
            opacity: 1,
            fade: 0.05
        };
        game.explosions.push(explosion);
    }
    
    // Draw player ship
    function drawPlayer() {
        ctx.fillStyle = game.player.color;
        
        // Draw ship body
        ctx.beginPath();
        ctx.moveTo(game.player.x + game.player.width / 2, game.player.y);
        ctx.lineTo(game.player.x + game.player.width, game.player.y + game.player.height);
        ctx.lineTo(game.player.x, game.player.y + game.player.height);
        ctx.closePath();
        ctx.fill();
        
        // Draw shield if active
        if (game.powerUpsActive.shield) {
            ctx.strokeStyle = '#00ff00';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(
                game.player.x + game.player.width / 2,
                game.player.y + game.player.height / 2,
                game.player.width / 2 + 10,
                0,
                Math.PI * 2
            );
            ctx.stroke();
        }
    }
    
    // Draw bullets
    function drawBullets() {
        ctx.fillStyle = '#ffeb3b';
        game.bullets.forEach(bullet => {
            ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
        });
    }
    
    // Draw enemies
    function drawEnemies() {
        game.enemies.forEach(enemy => {
            ctx.fillStyle = enemy.color;
            ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
        });
    }
    
    // Draw power-ups
    function drawPowerUps() {
        game.powerUps.forEach(powerUp => {
            ctx.fillStyle = powerUp.color;
            ctx.beginPath();
            ctx.arc(powerUp.x, powerUp.y, powerUp.radius, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw icon
            ctx.fillStyle = '#ffffff';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(powerUp.icon, powerUp.x, powerUp.y);
        });
    }
    
    // Draw explosions
    function drawExplosions() {
        game.explosions.forEach((explosion, index) => {
            ctx.fillStyle = `rgba(255, 87, 34, ${explosion.opacity})`;
            ctx.beginPath();
            ctx.arc(explosion.x, explosion.y, explosion.radius, 0, Math.PI * 2);
            ctx.fill();
            
            // Update explosion
            explosion.radius += explosion.growth;
            explosion.opacity -= explosion.fade;
            
            // Remove finished explosions
            if (explosion.opacity <= 0) {
                game.explosions.splice(index, 1);
            }
        });
    }
    
    // Move player
    function movePlayer() {
        if ((game.keys.ArrowLeft || game.keys.KeyA || game.keys.leftMobile) && game.player.x > 0) {
            game.player.x -= game.player.speed;
        }
        if ((game.keys.ArrowRight || game.keys.KeyD || game.keys.rightMobile) && game.player.x < canvas.width - game.player.width) {
            game.player.x += game.player.speed;
        }
    }
    
    // Shoot bullet
    function shoot() {
        const now = Date.now();
        if (now - game.lastShot > game.shotDelay) {
            if (game.powerUpsActive.multiShot) {
                // Shoot three bullets
                const offsets = [-15, 0, 15];
                offsets.forEach(offset => {
                    game.bullets.push({
                        x: game.player.x + game.player.width / 2 - 2.5 + offset,
                        y: game.player.y,
                        width: 5,
                        height: 15,
                        speed: 10
                    });
                });
            } else {
                // Shoot single bullet
                game.bullets.push({
                    x: game.player.x + game.player.width / 2 - 2.5,
                    y: game.player.y,
                    width: 5,
                    height: 15,
                    speed: 10
                });
            }
            game.lastShot = now;
        }
    }
    
    // Move bullets
    function moveBullets() {
        game.bullets.forEach((bullet, index) => {
            bullet.y -= bullet.speed;
            
            // Remove bullets that are off screen
            if (bullet.y + bullet.height < 0) {
                game.bullets.splice(index, 1);
            }
        });
    }
    
    // Spawn enemy
    function spawnEnemy() {
        const now = Date.now();
        if (now - game.lastEnemySpawn > game.enemySpawnRate) {
            const enemy = {
                x: Math.random() * (canvas.width - 40),
                y: -40,
                width: 40,
                height: 40,
                speed: 2 + game.level * 0.2,
                color: '#f44336'
            };
            game.enemies.push(enemy);
            game.lastEnemySpawn = now;
        }
    }
    
    // Move enemies
    function moveEnemies() {
        game.enemies.forEach((enemy, index) => {
            enemy.y += enemy.speed;
            
            // Remove enemies that are off screen
            if (enemy.y > canvas.height) {
                game.enemies.splice(index, 1);
                game.lives--;
                updateUI();
                checkGameOver();
            }
        });
    }
    
    // Spawn power-up randomly
    function spawnPowerUp() {
        if (Math.random() < 0.005) { // 0.5% chance per frame
            const types = [
                { type: 'rapidFire', color: '#ffeb3b', icon: '⚡' },
                { type: 'shield', color: '#4caf50', icon: '🛡️' },
                { type: 'multiShot', color: '#9c27b0', icon: '🔫' }
            ];
            const powerUpType = types[Math.floor(Math.random() * types.length)];
            
            game.powerUps.push({
                x: Math.random() * (canvas.width - 30),
                y: -15,
                radius: 15,
                speed: 3,
                type: powerUpType.type,
                color: powerUpType.color,
                icon: powerUpType.icon
            });
        }
    }
    
    // Move power-ups
    function movePowerUps() {
        game.powerUps.forEach((powerUp, index) => {
            powerUp.y += powerUp.speed;
            
            // Remove power-ups that are off screen
            if (powerUp.y > canvas.height) {
                game.powerUps.splice(index, 1);
            }
        });
    }
    
    // Check collisions
    function checkCollisions() {
        // Bullet-enemy collisions
        game.bullets.forEach((bullet, bulletIndex) => {
            game.enemies.forEach((enemy, enemyIndex) => {
                if (bullet.x < enemy.x + enemy.width &&
                    bullet.x + bullet.width > enemy.x &&
                    bullet.y < enemy.y + enemy.height &&
                    bullet.y + bullet.height > enemy.y) {
                    
                    // Collision detected
                    createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2);
                    game.bullets.splice(bulletIndex, 1);
                    game.enemies.splice(enemyIndex, 1);
                    game.score += 100;
                    updateUI();
                    
                    // Level up every 1000 points
                    if (game.score >= game.level * 1000) {
                        game.level++;
                        game.enemySpawnRate = Math.max(200, 1000 - game.level * 100);
                        updateUI();
                    }
                }
            });
        });
        
        // Player-enemy collisions
        game.enemies.forEach((enemy, index) => {
            if (game.player.x < enemy.x + enemy.width &&
                game.player.x + game.player.width > enemy.x &&
                game.player.y < enemy.y + enemy.height &&
                game.player.y + game.player.height > enemy.y) {
                
                if (!game.powerUpsActive.shield) {
                    createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2);
                    game.enemies.splice(index, 1);
                    game.lives--;
                    updateUI();
                    checkGameOver();
                } else {
                    // Shield protects from one hit
                    game.powerUpsActive.shield = false;
                    game.powerUpTimers.shield = 0;
                    updatePowerUpDisplay();
                    createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2);
                    game.enemies.splice(index, 1);
                }
            }
        });
        
        // Player-power-up collisions
        game.powerUps.forEach((powerUp, index) => {
            const dx = game.player.x + game.player.width / 2 - powerUp.x;
            const dy = game.player.y + game.player.height / 2 - powerUp.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < game.player.width / 2 + powerUp.radius) {
                // Collect power-up
                activatePowerUp(powerUp.type);
                game.powerUps.splice(index, 1);
            }
        });
    }
    
    // Activate power-up
    function activatePowerUp(type) {
        game.powerUpsActive[type] = true;
        game.powerUpTimers[type] = 10000; // 10 seconds
        
        switch(type) {
            case 'rapidFire':
                game.shotDelay = 200; // Faster shooting
                break;
            case 'shield':
                // Shield is handled in collision detection
                break;
            case 'multiShot':
                // Multi-shot is handled in shoot function
                break;
        }
        
        updatePowerUpDisplay();
    }
    
    // Update power-up timers
    function updatePowerUps() {
        Object.keys(game.powerUpTimers).forEach(key => {
            if (game.powerUpTimers[key] > 0) {
                game.powerUpTimers[key] -= 16; // Assuming 60fps
                
                if (game.powerUpTimers[key] <= 0) {
                    game.powerUpsActive[key] = false;
                    
                    // Reset effects
                    if (key === 'rapidFire') {
                        game.shotDelay = 500;
                    }
                    
                    updatePowerUpDisplay();
                }
            }
        });
    }
    
    // Check game over condition
    function checkGameOver() {
        if (game.lives <= 0) {
            game.running = false;
            finalScoreElement.textContent = game.score;
            gameOverScreen.style.display = 'flex';
        }
    }
    
    // Game loop
    function gameLoop() {
        if (!game.running || game.paused) return;
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update game state
        movePlayer();
        moveBullets();
        spawnEnemy();
        moveEnemies();
        spawnPowerUp();
        movePowerUps();
        checkCollisions();
        updatePowerUps();
        
        // Draw everything
        drawPlayer();
        drawBullets();
        drawEnemies();
        drawPowerUps();
        drawExplosions();
        
        // Continue game loop
        requestAnimationFrame(gameLoop);
    }
    
    // Event listeners for keyboard
    document.addEventListener('keydown', function(e) {
        game.keys[e.code] = true;
        
        // Space bar to shoot
        if (e.code === 'Space') {
            e.preventDefault();
            shoot();
        }
    });
    
    document.addEventListener('keyup', function(e) {
        game.keys[e.code] = false;
    });
    
    // Mobile controls
    leftBtn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        game.keys.leftMobile = true;
    });
    
    leftBtn.addEventListener('touchend', function(e) {
        e.preventDefault();
        game.keys.leftMobile = false;
    });
    
    rightBtn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        game.keys.rightMobile = true;
    });
    
    rightBtn.addEventListener('touchend', function(e) {
        e.preventDefault();
        game.keys.rightMobile = false;
    });
    
    shootBtn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        shoot();
    });
    
    // Mouse/touch shooting on canvas
    canvas.addEventListener('click', function() {
        shoot();
    });
    
    // Start game button
    startBtn.addEventListener('click', function() {
        if (!game.running) {
            init();
            game.running = true;
            game.paused = false;
            startBtn.disabled = true;
            pauseBtn.disabled = false;
            gameLoop();
        }
    });
    
    // Pause game button
    pauseBtn.addEventListener('click', function() {
        if (game.running) {
            game.paused = !game.paused;
            pauseBtn.textContent = game.paused ? 'RESUME' : 'PAUSE';
            
            if (!game.paused) {
                gameLoop();
            }
        }
    });
    
    // Restart game button
    restartBtn.addEventListener('click', function() {
        init();
        game.running = true;
        game.paused = false;
        pauseBtn.textContent = 'PAUSE';
        gameOverScreen.style.display = 'none';
        gameLoop();
    });
    
    // Prevent context menu on mobile
    canvas.addEventListener('contextmenu', function(e) {
        e.preventDefault();
    });
    
    // Initialize stars and UI
    createStars();
    updateUI();
});

