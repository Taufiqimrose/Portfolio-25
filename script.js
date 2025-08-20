// Three.js Animated Coding Lines Background
class ThreeJSBackground {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.codeLines = [];
        this.particles = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.time = 0;
        this.init();
    }

    init() {
        const canvas = document.getElementById('hero-canvas');
        if (!canvas) return;

        // Scene setup
        this.scene = new THREE.Scene();

        // Camera setup
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 10;

        // Renderer setup
        this.renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Create coding lines and particles
        this.createCodeLines();
        this.createParticles();

        // Add event listeners
        this.addEventListeners();

        // Start animation
        this.animate();
    }

    createCodeLines() {
        const codeSnippets = [
            'function createApp() {',
            'const app = express();',
            'app.use(cors());',
            'return app;',
            '}',
            'class Component {',
            'constructor(props) {',
            'this.state = {};',
            '}',
            'render() {',
            'return <div>;',
            '}',
            '}',
            'async function fetchData() {',
            'const response = await fetch(url);',
            'return response.json();',
            '}',
            'const router = express.Router();',
            'router.get("/api", handler);',
            'app.use(router);',
            'const [state, setState] = useState();',
            'useEffect(() => {',
            '// side effects',
            '}, []);',
            'const handleClick = () => {',
            'console.log("clicked");',
            '};',
            'try {',
            'const result = await api();',
            '} catch (error) {',
            'console.error(error);',
            '}',
            'const mapStateToProps = (state) => {',
            'return { data: state.data };',
            '};',
            'export default connect(mapStateToProps)(Component);',
            'const styles = StyleSheet.create({',
            'container: {',
            'flex: 1,',
            '},',
            '});',
            'docker run -d nginx',
            'kubectl apply -f deployment.yaml',
            'git commit -m "feat: add new feature"',
            'npm install package-name',
            'yarn add dependency',
            'pip install -r requirements.txt',
            'mvn clean install',
            'docker-compose up -d',
            'kubectl get pods',
            'aws s3 sync . s3://bucket',
            'terraform apply',
            'jest test.js',
            'cypress run',
            'webpack --mode production',
            'babel src -d dist',
            'eslint src/**/*.js',
            'prettier --write .',
            'husky install',
            'lint-staged',
            'commitizen init'
        ];

        // Create multiple code line streams
        for (let i = 0; i < 15; i++) {
            this.createCodeStream(i, codeSnippets);
        }
    }

    createCodeStream(streamIndex, snippets) {
        const stream = {
            lines: [],
            x: (streamIndex - 7) * 1.5, // Spread streams across screen
            speed: 0.02 + Math.random() * 0.03,
            color: this.getRandomCodeColor(),
            snippets: [...snippets].sort(() => Math.random() - 0.5) // Shuffle snippets
        };

        // Create initial lines for this stream
        for (let i = 0; i < 8; i++) {
            const line = this.createCodeLine(stream, i);
            stream.lines.push(line);
        }

        this.codeLines.push(stream);
    }

    createCodeLine(stream, lineIndex) {
        const snippet = stream.snippets[lineIndex % stream.snippets.length];
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 512;
        canvas.height = 48;

        // No background - transparent
        context.clearRect(0, 0, canvas.width, canvas.height);

        // Add text with bigger font
        context.fillStyle = stream.color;
        context.font = 'bold 40px "Courier New", monospace';
        context.textAlign = 'left';
        context.fillText(snippet, 10, 32);

        // Create texture and material
        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.SpriteMaterial({
            map: texture,
            transparent: true,
            opacity: 0.9
        });

        const sprite = new THREE.Sprite(material);
        sprite.scale.set(3, 0.3, 1);
        sprite.position.set(stream.x, 8 - lineIndex * 1.5, 0);

        // Store line data
        sprite.userData = {
            stream: stream,
            lineIndex: lineIndex,
            originalY: 8 - lineIndex * 1.5,
            speed: stream.speed,
            color: stream.color,
            snippet: snippet,
            originalScale: 1,
            isHighlighted: false
        };

        this.scene.add(sprite);
        return sprite;
    }

    getRandomCodeColor() {
        const colors = [
            '#6366f1', // Blue
            '#8b5cf6', // Purple
            '#06b6d4', // Cyan
            '#10b981', // Green
            '#f59e0b', // Orange
            '#ef4444', // Red
            '#84cc16', // Lime
            '#ec4899'  // Pink
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    createParticles() {
        const particleCount = 100;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            // Position
            positions[i] = (Math.random() - 0.5) * 20;
            positions[i + 1] = (Math.random() - 0.5) * 20;
            positions[i + 2] = (Math.random() - 0.5) * 10;

            // Color (subtle glow)
            const color = new THREE.Color(0x6366f1);
            color.setHSL(0.6 + Math.random() * 0.2, 0.8, 0.6);
            colors[i] = color.r;
            colors[i + 1] = color.g;
            colors[i + 2] = color.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.05,
            vertexColors: true,
            transparent: true,
            opacity: 0.6
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }

    addEventListeners() {
        window.addEventListener('resize', () => this.onWindowResize());
        
        document.addEventListener('mousemove', (event) => {
            this.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            this.mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
            
            // Store mouse position for proximity effects
            this.mousePosition = {
                x: event.clientX,
                y: event.clientY
            };
        });

        // Add click event for highlighting
        document.addEventListener('click', (event) => {
            this.handleClick(event);
        });
    }

    handleClick(event) {
        // Convert screen coordinates to world coordinates
        const mouse = new THREE.Vector2();
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        // Raycaster to detect clicked objects
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(mouse, this.camera);

        // Check intersection with code lines
        const intersects = raycaster.intersectObjects(this.scene.children, true);
        
        if (intersects.length > 0) {
            const clickedObject = intersects[0].object;
            
            // Check if it's a code line
            if (clickedObject.userData && clickedObject.userData.stream) {
                this.highlightCodeLine(clickedObject);
            }
        }
    }

    highlightCodeLine(line) {
        // Create highlight effect
        const originalColor = line.userData.color;
        const highlightColor = '#ffffff'; // White highlight
        
        // Change color to white
        this.updateCodeLine(line, line.userData.snippet, highlightColor);
        
        // Scale up slightly
        line.scale.setScalar(1.2);
        
        // Add glow effect
        line.material.opacity = 1;
        
        // Reset after 2 seconds
        setTimeout(() => {
            this.updateCodeLine(line, line.userData.snippet, originalColor);
            line.scale.setScalar(1);
            line.material.opacity = 0.9;
        }, 2000);
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.time += 0.01;

        // Animate code lines
        this.codeLines.forEach(stream => {
            stream.lines.forEach((line, index) => {
                // Move line down
                line.position.y -= stream.speed;
                
                // Reset line when it goes off screen
                if (line.position.y < -8) {
                    line.position.y = 8;
                    
                    // Change snippet and color occasionally
                    if (Math.random() < 0.3) {
                        const newSnippet = stream.snippets[Math.floor(Math.random() * stream.snippets.length)];
                        const newColor = this.getRandomCodeColor();
                        this.updateCodeLine(line, newSnippet, newColor);
                    }
                }

                // Fade effect based on position
                const fadeDistance = Math.abs(line.position.y);
                line.material.opacity = Math.max(0.1, 0.8 - fadeDistance * 0.1);

                // Subtle horizontal movement
                line.position.x = stream.x + Math.sin(this.time * 0.5 + index) * 0.1;
            });
        });

        // Animate particles
        if (this.particles) {
            this.particles.rotation.y += 0.001;
            this.particles.rotation.x += 0.0005;
        }

        // Camera movement based on mouse
        this.camera.position.x += (this.mouseX * 0.5 - this.camera.position.x) * 0.01;
        this.camera.position.y += (-this.mouseY * 0.5 - this.camera.position.y) * 0.01;
        this.camera.lookAt(0, 0, 0);

        this.renderer.render(this.scene, this.camera);
    }

    updateCodeLine(line, snippet, color) {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 512;
        canvas.height = 48;

        // No background - transparent
        context.clearRect(0, 0, canvas.width, canvas.height);

        // Add text with bigger font
        context.fillStyle = color;
        context.font = 'bold 20px "Courier New", monospace';
        context.textAlign = 'left';
        context.fillText(snippet, 10, 32);

        // Update texture
        const texture = new THREE.CanvasTexture(canvas);
        line.material.map = texture;
        line.material.needsUpdate = true;
    }
}

// Smooth Scrolling
class SmoothScroller {
    constructor() {
        this.init();
    }

    init() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Mobile Navigation
class MobileNav {
    constructor() {
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.init();
    }

    init() {
        this.hamburger.addEventListener('click', () => {
            this.hamburger.classList.toggle('active');
            this.navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.hamburger.classList.remove('active');
                this.navMenu.classList.remove('active');
            });
        });
    }
}



// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.project-card, .skill-tag, .experience-card');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
}

// Form Handling
class ContactForm {
    constructor() {
        this.form = document.querySelector('.contact-form form');
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSubmit();
            });
        }
    }

    handleSubmit() {
        const formData = new FormData(this.form);
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        // Show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            submitBtn.textContent = 'Message Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            
            // Reset form
            this.form.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 3000);
        }, 2000);
    }
}

// Parallax Effect
class ParallaxEffect {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.floating-card');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }
}

// Button Interactions
class ButtonInteractions {
    constructor() {
        this.init();
    }

    init() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                // Create ripple effect
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                button.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }
}

// Skill Tree Interactions
class SkillCategories {
    constructor() {
        this.skillItems = document.querySelectorAll('.skill-item');
        this.skillCategories = document.querySelectorAll('.skill-category');
        this.init();
    }

    init() {
        this.skillItems.forEach(item => {
            item.addEventListener('mouseenter', this.handleMouseEnter.bind(this));
            item.addEventListener('mouseleave', this.handleMouseLeave.bind(this));
            item.addEventListener('click', this.handleClick.bind(this));
        });

        // Add debugging for skill categories
        this.skillCategories.forEach(category => {
            category.addEventListener('mouseenter', this.handleCategoryMouseEnter.bind(this));
            category.addEventListener('mouseleave', this.handleCategoryMouseLeave.bind(this));
        });
    }

    handleCategoryMouseEnter(e) {
        const category = e.currentTarget;
        const tooltip = category.querySelector('.experience-tooltip');
        const experience = category.getAttribute('data-experience');
        console.log(`Hovering category: ${experience}`);
        
        if (tooltip) {
            tooltip.style.opacity = '1';
            tooltip.style.visibility = 'visible';
            tooltip.style.transform = 'translateX(-50%) translateY(0)';
        }
    }

    handleCategoryMouseLeave(e) {
        const category = e.currentTarget;
        const tooltip = category.querySelector('.experience-tooltip');
        
        if (tooltip) {
            tooltip.style.opacity = '0';
            tooltip.style.visibility = 'hidden';
            tooltip.style.transform = 'translateX(-50%) translateY(10px)';
        }
    }

    handleMouseEnter(e) {
        const item = e.currentTarget;
        const skillName = item.querySelector('.skill-name').textContent;
        
        // Add hover effect
        item.style.transform = 'translateY(-5px) scale(1.05)';
        
        console.log(`Hovering skill: ${skillName}`);
    }

    handleMouseLeave(e) {
        const item = e.currentTarget;
        
        // Reset transform
        item.style.transform = 'translateY(0) scale(1)';
    }

    handleClick(e) {
        const item = e.currentTarget;
        const skillName = item.querySelector('.skill-name').textContent;
        
        // Add click animation
        item.style.transform = 'translateY(-3px) scale(1.1)';
        setTimeout(() => {
            item.style.transform = 'translateY(-3px) scale(1.05)';
        }, 200);
        
        // Create ripple effect
        this.createRipple(item, e);
        
        console.log(`Clicked skill: ${skillName}`);
    }

    createRipple(item, e) {
        const ripple = document.createElement('div');
        ripple.className = 'skill-ripple';
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.4);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            z-index: 15;
        `;

        const rect = item.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        item.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
}

// Work Experience Timeline
class WorkExperience {
    constructor() {
        this.cards = document.querySelectorAll('.experience-card');
        this.init();
    }

    init() {
        this.observeCards();
        this.addHoverEffects();
    }

    observeCards() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '0px 0px -50px 0px'
        });

        this.cards.forEach(card => {
            observer.observe(card);
        });
    }

    addHoverEffects() {
        this.cards.forEach(card => {
            const content = card.querySelector('.card-content');
            const logo = card.querySelector('.company-logo');
            const techTags = card.querySelectorAll('.tech-tag');

            // Card hover effect
            card.addEventListener('mouseenter', () => {
                content.style.transform = 'translateY(-10px) scale(1.02)';
                logo.style.transform = 'scale(1.1) rotate(5deg)';
            });

            card.addEventListener('mouseleave', () => {
                content.style.transform = 'translateY(0) scale(1)';
                logo.style.transform = 'scale(1) rotate(0deg)';
            });

            // Tech tag hover effects
            techTags.forEach(tag => {
                tag.addEventListener('mouseenter', () => {
                    tag.style.transform = 'translateY(-3px) scale(1.05)';
                });

                tag.addEventListener('mouseleave', () => {
                    tag.style.transform = 'translateY(0) scale(1)';
                });
            });
        });
    }
}


// Initialize all classes when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Three.js background
    new ThreeJSBackground();
    
    // Initialize other features
    new SmoothScroller();
    new MobileNav();
    new ScrollAnimations();
    new ContactForm();
    new ParallaxEffect();
    new ButtonInteractions();
    new SkillCategories();
    new WorkExperience(); // Initialize WorkExperience

});

// Add ripple effect CSS
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add smooth reveal animations for sections
const revealSections = () => {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        observer.observe(section);
    });
};

// Add CSS for reveal animations and button effects
const revealStyle = document.createElement('style');
revealStyle.textContent = `
    section {
        opacity: 0;
        transform: translateY(50px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    section.revealed {
        opacity: 1;
        transform: translateY(0);
    }
    
    .hero {
        opacity: 1;
        transform: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .btn {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(revealStyle);

// Smooth scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navbarHeight = 80; // Approximate navbar height
        const sectionTop = section.offsetTop - navbarHeight;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
    
    // Add click feedback
    const button = event.target;
    if (button.classList.contains('btn')) {
        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        `;
        
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
}

// Initialize reveal animations
document.addEventListener('DOMContentLoaded', revealSections);

// Add floating particles effect
const addFloatingParticles = () => {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'floating-particles';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(99, 102, 241, 0.3);
            border-radius: 50%;
            animation: float-particle ${Math.random() * 10 + 10}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        particlesContainer.appendChild(particle);
    }
    
    document.body.appendChild(particlesContainer);
};

// Add CSS for floating particles
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes float-particle {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// Initialize floating particles
document.addEventListener('DOMContentLoaded', addFloatingParticles);
