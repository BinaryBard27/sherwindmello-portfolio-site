// ============================================
// 3D ANIMATED BACKGROUND WITH PARTICLES
// ============================================

class Background3D {
    constructor() {
        this.canvas = document.getElementById('background3d');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 80;
        this.mouseX = 0;
        this.mouseY = 0;
        this.scrollY = 0;

        this.init();
    }

    init() {
        this.resize();
        this.createParticles();
        this.addEventListeners();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = document.documentElement.scrollHeight;
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                z: Math.random() * 1000,
                size: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                speedZ: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2,
                color: this.getRandomColor()
            });
        }
    }

    getRandomColor() {
        const colors = [
            'rgba(37, 99, 235, ', // Blue
            'rgba(16, 185, 129, ', // Green
            'rgba(59, 130, 246, ', // Light Blue
            'rgba(34, 197, 94, '   // Light Green
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    addEventListeners() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });

        window.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY + this.scrollY;
        });

        window.addEventListener('scroll', () => {
            this.scrollY = window.pageYOffset;
        });
    }

    drawParticle(particle) {
        // 3D perspective calculation
        const scale = 1000 / (1000 + particle.z);
        const x2d = (particle.x - this.canvas.width / 2) * scale + this.canvas.width / 2;
        const y2d = (particle.y - this.canvas.height / 2) * scale + this.canvas.height / 2;
        const size = particle.size * scale;

        // Mouse interaction
        const dx = this.mouseX - x2d;
        const dy = this.mouseY - y2d;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
            const force = (150 - distance) / 150;
            particle.x -= dx * force * 0.03;
            particle.y -= dy * force * 0.03;
        }

        // Draw particle with glow effect
        const gradient = this.ctx.createRadialGradient(x2d, y2d, 0, x2d, y2d, size * 3);
        gradient.addColorStop(0, particle.color + particle.opacity + ')');
        gradient.addColorStop(0.5, particle.color + (particle.opacity * 0.5) + ')');
        gradient.addColorStop(1, particle.color + '0)');

        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(x2d, y2d, size * 3, 0, Math.PI * 2);
        this.ctx.fill();

        // Draw core
        this.ctx.fillStyle = particle.color + particle.opacity + ')';
        this.ctx.beginPath();
        this.ctx.arc(x2d, y2d, size, 0, Math.PI * 2);
        this.ctx.fill();
    }

    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    const opacity = (1 - distance / 150) * 0.15;
                    this.ctx.strokeStyle = `rgba(37, 99, 235, ${opacity})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }

    updateParticles() {
        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            particle.z -= particle.speedZ;

            // Reset particle if it goes out of bounds
            if (particle.z < 1) {
                particle.z = 1000;
                particle.x = Math.random() * this.canvas.width;
                particle.y = Math.random() * this.canvas.height;
            }

            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.speedX *= -1;
            }

            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.speedY *= -1;
            }
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw connections first (behind particles)
        this.drawConnections();

        // Update and draw particles
        this.updateParticles();
        this.particles.forEach(particle => this.drawParticle(particle));

        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// 3D FLOATING SHAPES
// ============================================

class FloatingShapes {
    constructor() {
        this.canvas = document.getElementById('shapes3d');
        this.ctx = this.canvas.getContext('2d');
        this.shapes = [];
        this.shapeCount = 15;
        this.scrollY = 0;

        this.init();
    }

    init() {
        this.resize();
        this.createShapes();
        this.addEventListeners();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createShapes() {
        this.shapes = [];
        const shapeTypes = ['circle', 'square', 'triangle', 'hexagon'];

        for (let i = 0; i < this.shapeCount; i++) {
            this.shapes.push({
                type: shapeTypes[Math.floor(Math.random() * shapeTypes.length)],
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height * 3,
                size: Math.random() * 60 + 30,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.02,
                speedY: Math.random() * 0.5 + 0.2,
                opacity: Math.random() * 0.1 + 0.05,
                color: this.getRandomColor(),
                depth: Math.random()
            });
        }
    }

    getRandomColor() {
        const colors = [
            'rgba(37, 99, 235, ',
            'rgba(16, 185, 129, ',
            'rgba(59, 130, 246, ',
            'rgba(34, 197, 94, '
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    addEventListeners() {
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('scroll', () => {
            this.scrollY = window.pageYOffset;
        });
    }

    drawShape(shape) {
        const parallaxY = shape.y - this.scrollY * (0.5 + shape.depth * 0.5);

        // Only draw if visible
        if (parallaxY < -shape.size || parallaxY > this.canvas.height + shape.size) {
            return;
        }

        this.ctx.save();
        this.ctx.translate(shape.x, parallaxY);
        this.ctx.rotate(shape.rotation);
        this.ctx.fillStyle = shape.color + shape.opacity + ')';
        this.ctx.strokeStyle = shape.color + (shape.opacity * 2) + ')';
        this.ctx.lineWidth = 2;

        switch (shape.type) {
            case 'circle':
                this.ctx.beginPath();
                this.ctx.arc(0, 0, shape.size / 2, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.stroke();
                break;

            case 'square':
                this.ctx.fillRect(-shape.size / 2, -shape.size / 2, shape.size, shape.size);
                this.ctx.strokeRect(-shape.size / 2, -shape.size / 2, shape.size, shape.size);
                break;

            case 'triangle':
                this.ctx.beginPath();
                this.ctx.moveTo(0, -shape.size / 2);
                this.ctx.lineTo(shape.size / 2, shape.size / 2);
                this.ctx.lineTo(-shape.size / 2, shape.size / 2);
                this.ctx.closePath();
                this.ctx.fill();
                this.ctx.stroke();
                break;

            case 'hexagon':
                this.ctx.beginPath();
                for (let i = 0; i < 6; i++) {
                    const angle = (Math.PI / 3) * i;
                    const x = (shape.size / 2) * Math.cos(angle);
                    const y = (shape.size / 2) * Math.sin(angle);
                    if (i === 0) {
                        this.ctx.moveTo(x, y);
                    } else {
                        this.ctx.lineTo(x, y);
                    }
                }
                this.ctx.closePath();
                this.ctx.fill();
                this.ctx.stroke();
                break;
        }

        this.ctx.restore();
    }

    updateShapes() {
        this.shapes.forEach(shape => {
            shape.rotation += shape.rotationSpeed;
            shape.y += shape.speedY;

            // Reset shape if it goes off screen
            if (shape.y - this.scrollY > this.canvas.height + shape.size) {
                shape.y = -shape.size;
                shape.x = Math.random() * this.canvas.width;
            }
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.updateShapes();
        this.shapes.forEach(shape => this.drawShape(shape));

        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// INITIALIZE ON LOAD
// ============================================

window.addEventListener('load', () => {
    new Background3D();
    new FloatingShapes();
});
