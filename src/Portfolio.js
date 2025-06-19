import React, { useState, useEffect, useRef } from 'react';

const Portfolio = () => {
  const [currentSection, setCurrentSection] = useState('home');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [preferReducedMotion, setPrefersReducedMotion] = useState(false);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    // Check for reduced motion preference 
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      
      // Update header styling based on scroll
      const header = document.querySelector('.header');
      if (header) {
        if (currentScrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
    };
    
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setCurrentSection(sectionId);
  };

  // Enhanced intersection observer for better active section detection
  useEffect(() => {
    const observerOptions = {
      threshold: 0.2, // Reduced threshold for better detection
      rootMargin: '-80px 0px -50% 0px' // Account for fixed header and better center detection
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setCurrentSection(entry.target.id);
        }
      });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => observer.observe(section));

    return () => {
      sections.forEach(section => observer.unobserve(section));
    };
  }, []);

  // Tech icons with real logos from CDN
  const techIcons = {
    // Programming Languages
    'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    'Java': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    'TypeScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    'Go': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
    'Ruby': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg',
    'C++': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
    'C#': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
    
    // Frontend Technologies
    'React': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    'React Native': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    'jQuery': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg',
    'HTML5': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    'CSS3': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    
    // Backend Frameworks
    'Django': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg',
    'Flask': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg',
    'Spring Boot': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
    'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    'Express.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    
    // Cloud & Infrastructure
    'AWS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
    'Azure': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
    'Docker': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    'Kubernetes': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg',
    'Terraform': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg',
    
    // Databases
    'MySQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    'PostgreSQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    'MongoDB': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    'Redis': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',
    'Neo4j': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/neo4j/neo4j-original.svg',
    
    // DevOps & Tools
    'Jenkins': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg',
    'Git/GitHub': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    'GraphQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg',
    'Jira': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg',
    
    // Fallback emojis for technologies without available icons
    'Ruby on Rails': '💎',
    'DynamoDB': '⚡',
    'Elasticsearch': '🔍',
    'Machine Learning': '🤖',
    'AI Integration': '🧠',
    'Computer Vision': '👁️',
    'AR/VR': '🥽',
    'Raspberry Pi': '🍓',
    'IoT Architecture': '🌐',
    'Agile/SCRUM': '🏃‍♂️',
    'RESTful APIs': '🔌',
    'gRPC': '⚡',
    'WebAssembly': '🔧',
    'CloudFormation': '📋',
    'Microservices': '🧩',
    'Load Balancing': '⚖️',
    'Auto Scaling': '📈',
    'Infrastructure as Code': '🏗️',
    'Container Orchestration': '🎼',
    'Deployment Automation': '🚀',
    'SQL Alchemy': '🗃️',
    'Data Analysis': '📊',
    'Database Design': '🗄️',
    'ARCore/ARKit': '📲',
    'Natural Language Processing': '💬',
    'Amazon Bedrock': '🪨',
    'Sensor Integration': '📡',
    'Real-time Systems': '⏱️',
    'Edge Computing': '🔄',
    'Hardware Programming': '⚙️',
    'Embedded Systems': '🔧',
    'Unit Testing': '🧪',
    'Integration Testing': '🔗',
    'Test Automation': '🤖',
    'Code Review': '👀',
    'Performance Optimization': '⚡',
    'Security Best Practices': '🔒',
    'TDD/BDD': '🎯',
    'Technical Documentation': '📝',
    'Mentoring': '👨‍🏫',
    'Team Collaboration': '🤝',
    'Stakeholder Management': '💼',
    'Responsive Design': '📱',
    'Progressive Web Apps': '📲',
    'UI/UX Design': '🎨',
    'CI/CD': '🔄',
    'DataDog': '🐕',
    'AWS Lambda': '⚡',
    'AWS IoT Core': '🌐',
    'AWS Bedrock AI': '🪨',
    'AWS DynamoDB': '⚡',
    'AWS Cognito': '🔐',
    'AWS SNS': '📢',
    'AWS SES': '📧',
    'AWS S3': '☁️',
    'Amazon SageMaker': '🤖',
    'Amazon RDS': '🗄️',
    'Amazon Translate': '🌍',
    'Amazon Comprehend': '📝',
    'AWS Amplify': '⚡',
    'Amazon Rekognition': '👁️',
    'AWS EC2': '☁️',
    'AWS CloudFront': '🌐',
    'AWS Elastic Beanstalk': '🌱',
    'AWS API Gateway': '🚪',
    'ViroReact': '🥽'
  };

  return (
    <div className="portfolio">
      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          overflow-x: hidden;
        }

        .portfolio {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          background: linear-gradient(135deg, #0a1a0a 0%, #1a3d1a 50%, #2d5a2d 100%);
          color: #e8f5e8;
          min-height: 100vh;
          position: relative;
          perspective: 1000px;
          transform-style: preserve-3d;
        }
        
        /* Respect reduced motion preference */
        @media (prefers-reduced-motion: reduce){
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }

        /* Animated Background */
        .bg-particles {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          overflow: hidden;
        }

        .particle {
          position: absolute;
          background: radial-gradient(circle, #ffd700, #ffed4e);
          border-radius: 50%;
          animation: float-particle 15s linear infinite;
        }

        .particle:nth-child(odd) {
          background: radial-gradient(circle, #32cd32, #90ee90);
          animation: float-particle-reverse 18s linear infinite;
        }

        .particle:nth-child(3n) {
          background: radial-gradient(circle, #ff6b6b, #ff8e8e);
          animation: float-particle-diagonal 20s linear infinite;
        }

        @keyframes float-particle {
          0% {
            transform: translateY(100vh) rotate(0deg) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(90vh) rotate(36deg) scale(1);
          }
          90% {
            opacity: 1;
            transform: translateY(-10vh) rotate(324deg) scale(1);
          }
          100% {
            transform: translateY(-20vh) rotate(360deg) scale(0);
            opacity: 0;
          }
        }

        @keyframes float-particle-reverse {
          0% {
            transform: translateY(-20vh) translateX(0) rotate(0deg) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(-10vh) translateX(10px) rotate(-36deg) scale(1);
          }
          90% {
            opacity: 1;
            transform: translateY(90vh) translateX(-10px) rotate(-324deg) scale(1);
          }
          100% {
            transform: translateY(100vh) translateX(0) rotate(-360deg) scale(0);
            opacity: 0;
          }
        }

        @keyframes float-particle-diagonal {
          0% {
            transform: translateY(100vh) translateX(-50vw) rotate(0deg) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(90vh) translateX(-40vw) rotate(45deg) scale(1);
          }
          90% {
            opacity: 1;
            transform: translateY(-10vh) translateX(40vw) rotate(315deg) scale(1);
          }
          100% {
            transform: translateY(-20vh) translateX(50vw) rotate(360deg) scale(0);
            opacity: 0;
          }
        }

        /* Floating Geometric Shapes - More Subtle */
        .floating-shape {
          position: absolute;
          width: 30px;
          height: 30px;
          background: linear-gradient(45deg, rgba(50, 205, 50, 0.1), rgba(255, 215, 0, 0.1));
          border-radius: 20%;
          animation: float-shape-subtle 35s ease-in-out infinite;
          opacity: 0.3;
        }

        .floating-shape:nth-child(2n) {
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(255, 215, 0, 0.08), rgba(50, 205, 50, 0.08));
          animation: float-shape-rotate-subtle 45s linear infinite;
        }

        @keyframes float-shape-subtle {
          0%, 100% {
            transform: translateY(0) translateX(0) rotate(0deg) scale(1);
            opacity: 0.2;
          }
          50% {
            transform: translateY(-30px) translateX(20px) rotate(180deg) scale(1.1);
            opacity: 0.4;
          }
        }

        @keyframes float-shape-rotate-subtle {
          0% {
            transform: rotate(0deg) scale(1);
            opacity: 0.2;
          }
          100% {
            transform: rotate(360deg) scale(1.1);
            opacity: 0.3;
          }
        }

        /* Pulsing Orbs - Much More Subtle */
        .pulsing-orb {
          position: absolute;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 215, 0, 0.08) 0%, rgba(50, 205, 50, 0.04) 50%, transparent 100%);
          animation: orb-pulse-subtle 20s ease-in-out infinite;
          filter: blur(3px);
          opacity: 0.6;
        }

        .pulsing-orb:nth-child(odd) {
          background: radial-gradient(circle, rgba(50, 205, 50, 0.08) 0%, rgba(255, 215, 0, 0.04) 50%, transparent 100%);
          animation: orb-pulse-reverse-subtle 25s ease-in-out infinite;
        }

        @keyframes orb-pulse-subtle {
          0%, 100% {
            transform: scale(1);
            opacity: 0.3;
          }
          50% {
            transform: scale(1.3);
            opacity: 0.5;
          }
        }

        @keyframes orb-pulse-reverse-subtle {
          0%, 100% {
            transform: scale(1.2);
            opacity: 0.2;
          }
          50% {
            transform: scale(0.8);
            opacity: 0.6;
          }
        }

        /* Much More Subtle Ambient Effects */
        .bg-particles::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: 
            radial-gradient(circle at 15% 25%, rgba(50, 205, 50, 0.03) 0%, transparent 40%),
            radial-gradient(circle at 85% 75%, rgba(255, 215, 0, 0.03) 0%, transparent 40%),
            radial-gradient(circle at 45% 55%, rgba(50, 205, 50, 0.02) 0%, transparent 50%);
          animation: ambient-glow-subtle 25s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes ambient-glow-subtle {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.05);
          }
        }

        /* Header - Always accompanies the user */
        .header {
          position: fixed;
          top: 0;
          width: 100%;
          background: rgba(10, 26, 10, 0.95);
          backdrop-filter: blur(20px);
          z-index: 1000;
          padding: 1rem 0;
          border-bottom: 2px solid rgba(255, 215, 0, 0.3);
          transition: all 0.3s ease;
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
        }

        /* Enhanced scroll effect */
        .header.scrolled {
          background: rgba(10, 26, 10, 0.98);
          backdrop-filter: blur(25px);
          border-bottom: 2px solid rgba(255, 215, 0, 0.5);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
          padding: 0.8rem 0;
        }

        .nav {
          display: flex;
          justify-content: center;
          gap: 3rem;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .nav-link {
          color: #e8f5e8;
          text-decoration: none;
          font-weight: 600;
          font-size: 1.1rem;
          position: relative;
          padding: 0.5rem 1rem;
          transition: all 0.3s ease;
          cursor: pointer;
          border-radius: 8px;
        }

        .nav-link.active {
          color: #ffd700;
          background: rgba(255, 215, 0, 0.1);
          transform: translateY(-2px);
        }

        .nav-link.active::before {
          width: 100%;
          background: linear-gradient(90deg, #32cd32, #ffd700);
        }

        .nav-link::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 3px;
          background: linear-gradient(90deg, #32cd32, #ffd700);
          transition: all 0.3s ease;
          transform: translateX(-50%);
          border-radius: 2px;
        }

        .nav-link:hover::before {
          width: 100%;
        }

        .nav-link:hover {
          color: #ffd700;
          transform: translateY(-2px);
          background: rgba(255, 215, 0, 0.05);
        }

        /* Enhanced 3D Hero Section */
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          position: relative;
          padding: 2rem;
          overflow: hidden;
          perspective: 1500px;
          transform-style: preserve-3d;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: 
            radial-gradient(circle at 20% 80%, rgba(50, 205, 50, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 215, 0, 0.3) 0%, transparent 50%);
          animation: hero-bg-shift 10s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        @keyframes hero-bg-shift {
          0%, 100% { 
            opacity: 0.3; 
            transform: scale(1) rotateX(0deg) rotateY(0deg);
          }
          50% { 
            opacity: 0.6; 
            transform: scale(1.1) rotateX(5deg) rotateY(5deg);
          }
        }

        .hero-content {
          max-width: 800px;
          z-index: 2;
          transform-style: preserve-3d;
          animation: hero-content-float 8s ease-in-out infinite;
        }

        @keyframes hero-content-float {
          0%, 100% { 
            transform: translateZ(0) rotateX(0deg) rotateY(0deg);
          }
          25% { 
            transform: translateZ(20px) rotateX(2deg) rotateY(1deg);
          }
          50% { 
            transform: translateZ(0) rotateX(0deg) rotateY(-1deg);
          }
          75% { 
            transform: translateZ(20px) rotateX(-2deg) rotateY(1deg);
          }
        }

        .hero-title {
          font-size: clamp(3rem, 8vw, 8rem);
          font-weight: 900;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #32cd32, #ffd700, #90ee90, #ffd700);
          background-size: 400% 400%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: 
            gradient-shift 4s ease-in-out infinite, 
            letter-dance 6s ease-in-out infinite,
            title-glow 3s ease-in-out infinite alternate;
          position: relative;
        }

        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes letter-dance {
          0%, 100% { transform: translateY(0) rotateX(0) scale(1); }
          25% { transform: translateY(-5px) rotateX(5deg) scale(1.02); }
          50% { transform: translateY(5px) rotateX(-5deg) scale(0.98); }
          75% { transform: translateY(-3px) rotateX(3deg) scale(1.01); }
        }

        @keyframes title-glow {
          from { 
            filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
          }
          to { 
            filter: drop-shadow(0 0 30px rgba(50, 205, 50, 0.8)) 
                    drop-shadow(0 0 50px rgba(255, 215, 0, 0.6));
          }
        }

        .hero-subtitle {
          font-size: clamp(1.2rem, 4vw, 1.8rem);
          color: #90ee90;
          margin-bottom: 1rem;
          white-space: nowrap;
          overflow: hidden;
          border-right: 3px solid #ffd700;
          width: 0;
          margin-left: auto;
          margin-right: auto;
          animation: typewriter-reveal 5s ease-out 1s both;
        }

        @keyframes typewriter-reveal {
          from { 
            width: 0;
          }
          to { 
            width: 100%;
            max-width: 800px;
          }
        }

        .hero-tagline {
          font-size: 1.3rem;
          color: #ffd700;
          margin-bottom: 3rem;
          animation: fade-slide-up 1s ease-out 4s both;
        }

        @keyframes fade-slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .cta-buttons {
          display: flex;
          gap: 2rem;
          justify-content: center;
          flex-wrap: wrap;
          animation: fade-slide-up 1s ease-out 5s both;
        }

        .btn {
          padding: 15px 35px;
          border: 3px solid;
          background: transparent;
          color: inherit;
          text-decoration: none;
          border-radius: 50px;
          font-weight: 700;
          font-size: 1.1rem;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .btn-primary {
          border-color: #32cd32;
          color: #32cd32;
        }

        .btn-primary::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(50, 205, 50, 0.3), transparent);
          transition: left 0.6s ease;
        }

        .btn-primary:hover {
          background: rgba(50, 205, 50, 0.1);
          transform: translateY(-3px) scale(1.05) rotateX(10deg);
          box-shadow: 0 10px 30px rgba(50, 205, 50, 0.3);
        }

        .btn-primary:hover::before {
          left: 100%;
        }

        .btn-secondary {
          border-color: #ffd700;
          color: #ffd700;
        }

        .btn-secondary:hover {
          background: rgba(255, 215, 0, 0.1);
          transform: translateY(-3px) scale(1.05) rotateX(10deg);
          box-shadow: 0 10px 30px rgba(255, 215, 0, 0.3);
        }

        /* Enhanced Profile Container */
        .profile-container {
          position: relative;
          margin: 3rem auto;
          width: 350px;
          height: 350px;
        }

        .profile-image-photo {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          object-position: center;
          position: relative;
          animation: 
            profile-float 4s ease-in-out infinite,
            profile-glow 3s ease-in-out infinite alternate,
            profile-pulse 6s ease-in-out infinite,
            profile-rotate 20s linear infinite;
          box-shadow: 
            0 0 50px rgba(50, 205, 50, 0.4),
            0 0 100px rgba(255, 215, 0, 0.2),
            inset 0 0 50px rgba(255, 255, 255, 0.1);
          border: 4px solid transparent;
          background: linear-gradient(135deg, #32cd32, #ffd700, #32cd32, #ffd700) border-box;
          background-size: 400% 400%;
          transition: all 0.3s ease;
        }

        .profile-image-photo:hover {
          animation-play-state: paused;
          transform: scale(1.1) rotateY(15deg) rotateX(5deg);
          box-shadow: 
            0 0 80px rgba(255, 215, 0, 0.8),
            0 0 120px rgba(50, 205, 50, 0.6),
            inset 0 0 80px rgba(255, 255, 255, 0.2);
        }

        @keyframes profile-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-15px) rotate(5deg); }
          50% { transform: translateY(0) rotate(0deg); }
          75% { transform: translateY(15px) rotate(-5deg); }
        }

        @keyframes profile-glow {
          0% { box-shadow: 0 0 50px rgba(50, 205, 50, 0.4), 0 0 100px rgba(255, 215, 0, 0.2); }
          100% { box-shadow: 0 0 80px rgba(255, 215, 0, 0.6), 0 0 120px rgba(50, 205, 50, 0.3); }
        }

        @keyframes profile-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        @keyframes profile-rotate {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(360deg); }
        }

        .profile-ring {
          position: absolute;
          top: -20px;
          left: -20px;
          right: -20px;
          bottom: -20px;
          border: 3px solid transparent;
          border-radius: 50%;
          background: linear-gradient(45deg, #32cd32, #ffd700, #32cd32, #ffd700, #32cd32) border-box;
          background-size: 400% 400%;
          animation: 
            ring-rotate 8s linear infinite,
            ring-pulse 4s ease-in-out infinite,
            ring-gradient 6s ease-in-out infinite;
        }

        @keyframes ring-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes ring-pulse {
          0%, 100% { 
            transform: rotate(0deg) scale(1);
            opacity: 0.8;
          }
          50% { 
            transform: rotate(180deg) scale(1.1);
            opacity: 1;
          }
        }

        @keyframes ring-gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        /* Section Styling */
        .section {
          padding: 6rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
        }

        .section-title {
          font-size: 4rem;
          text-align: center;
          margin-bottom: 4rem;
          background: linear-gradient(135deg, #32cd32, #ffd700);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          position: relative;
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          width: 100px;
          height: 4px;
          background: linear-gradient(90deg, #32cd32, #ffd700);
          transform: translateX(-50%);
          border-radius: 2px;
          animation: underline-glow 2s ease-in-out infinite alternate;
        }

        @keyframes underline-glow {
          from { box-shadow: 0 0 10px rgba(255, 215, 0, 0.5); }
          to { box-shadow: 0 0 20px rgba(50, 205, 50, 0.8); }
        }

        /* About Section */
        .about-content {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 5rem;
          align-items: center;
        }

        .about-text {
          font-size: 1.2rem;
          line-height: 1.8;
          color: #c8e6c8;
          animation: text-reveal 1s ease-out;
        }

        @keyframes text-reveal {
          from {
            opacity: 0;
            transform: translateX(-30px) rotateY(-10deg);
          }
          to {
            opacity: 1;
            transform: translateX(0) rotateY(0);
          }
        }

        .highlight {
          background: linear-gradient(135deg, #32cd32, #ffd700);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 700;
          animation: highlight-pulse 2s ease-in-out infinite;
          position: relative;
        }

        @keyframes highlight-pulse {
          0%, 100% { 
            transform: scale(1);
            filter: brightness(1);
          }
          50% { 
            transform: scale(1.05);
            filter: brightness(1.2);
          }
        }

        /* Enhanced Skills Grid */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2.5rem;
          margin-top: 4rem;
        }

        .skill-card {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          padding: 2.5rem;
          border: 2px solid rgba(50, 205, 50, 0.3);
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
          animation: card-entrance 0.8s ease-out;
        }

        @keyframes card-entrance {
          from {
            opacity: 0;
            transform: translateY(30px) rotateX(20deg) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotateX(0) scale(1);
          }
        }

        .skill-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.1), transparent);
          transition: left 0.6s ease;
        }

        .skill-card::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: 
            radial-gradient(circle at 30% 70%, rgba(50, 205, 50, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 70% 30%, rgba(255, 215, 0, 0.1) 0%, transparent 50%);
          opacity: 0;
          transition: opacity 0.4s ease;
          animation: card-bg-float 8s ease-in-out infinite;
        }

        @keyframes card-bg-float {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.1) rotate(5deg); }
        }

        .skill-card:hover {
          transform: translateY(-15px) rotateY(5deg) rotateX(5deg) scale(1.02);
          box-shadow: 
            0 25px 50px rgba(50, 205, 50, 0.2),
            0 0 80px rgba(255, 215, 0, 0.3);
          border-color: rgba(255, 215, 0, 0.5);
        }

        .skill-card:hover::before {
          left: 100%;
        }

        .skill-card:hover::after {
          opacity: 1;
        }

        .skill-title {
          color: #ffd700;
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          font-weight: 700;
          animation: skill-title-dance 3s ease-in-out infinite;
          text-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
        }

        @keyframes skill-title-dance {
          0%, 100% { 
            transform: translateX(0) scale(1);
            text-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
          }
          25% { 
            transform: translateX(5px) scale(1.02);
            text-shadow: 0 0 20px rgba(255, 215, 0, 0.6);
          }
          75% { 
            transform: translateX(-5px) scale(1.02);
            text-shadow: 0 0 20px rgba(50, 205, 50, 0.6);
          }
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
        }

        .skill-tag {
          background: linear-gradient(135deg, rgba(50, 205, 50, 0.2), rgba(255, 215, 0, 0.2));
          background-size: 200% 200%;
          color: #e8f5e8;
          padding: 0.8rem 1.5rem;
          border-radius: 25px;
          font-size: 0.95rem;
          font-weight: 600;
          border: 1px solid rgba(50, 205, 50, 0.4);
          transition: all 0.3s ease;
          animation: 
            tag-bob 4s ease-in-out infinite,
            tag-shimmer 6s ease-in-out infinite;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .skill-tag::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.4), transparent);
          transition: left 0.6s ease;
        }

        .skill-tag:hover::before {
          left: 100%;
        }

        @keyframes tag-bob {
          0%, 100% { 
            transform: translateY(0) rotate(0deg) scale(1);
          }
          50% { 
            transform: translateY(-3px) rotate(1deg) scale(1.05);
          }
        }

        @keyframes tag-shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .skill-tag:hover {
          background: linear-gradient(135deg, rgba(255, 215, 0, 0.4), rgba(50, 205, 50, 0.4));
          transform: scale(1.15) rotate(5deg) translateY(-5px);
          box-shadow: 
            0 10px 25px rgba(255, 215, 0, 0.4),
            0 0 30px rgba(50, 205, 50, 0.3);
          border-color: rgba(255, 215, 0, 0.8);
        }

        .tech-icon {
          width: 1.2rem;
          height: 1.2rem;
          animation: icon-dance 2s ease-in-out infinite;
          filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.5));
          object-fit: contain;
        }

        .tech-icon-emoji {
          font-size: 1.2rem;
          animation: icon-dance 2s ease-in-out infinite;
          filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.5));
        }

        @keyframes icon-dance {
          0%, 100% { 
            transform: rotate(0deg) scale(1);
            filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.5));
          }
          25% { 
            transform: rotate(5deg) scale(1.1);
            filter: drop-shadow(0 0 10px rgba(50, 205, 50, 0.7));
          }
          50% { 
            transform: rotate(0deg) scale(1.05);
            filter: drop-shadow(0 0 8px rgba(255, 215, 0, 0.8));
          }
          75% { 
            transform: rotate(-5deg) scale(1.1);
            filter: drop-shadow(0 0 10px rgba(50, 205, 50, 0.7));
          }
        }

        /* Project Styling */
        .project-logo {
          display: flex;
          justify-content: center;
          margin-bottom: 2rem;
          animation: logo-entrance 1s ease-out;
        }

        .project-logo-img {
          width: 120px;
          height: 120px;
          object-fit: contain;
          animation: 
            logo-float 4s ease-in-out infinite,
            logo-glow 3s ease-in-out infinite alternate,
            logo-spin 15s linear infinite,
            logo-bounce 6s ease-in-out infinite;
          filter: 
            drop-shadow(0 0 20px rgba(50, 205, 50, 0.4))
            drop-shadow(0 0 40px rgba(255, 215, 0, 0.3));
          transition: all 0.4s ease;
          transform-origin: center;
        }

        .project-logo-img:hover {
          animation-play-state: paused;
          transform: scale(1.2) rotate(15deg) translateY(-10px);
          filter: 
            drop-shadow(0 0 40px rgba(255, 215, 0, 0.8))
            drop-shadow(0 0 60px rgba(50, 205, 50, 0.6))
            brightness(1.2)
            saturate(1.3);
        }

        @keyframes logo-entrance {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.8) rotateX(20deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1) rotateX(0);
          }
        }

        @keyframes logo-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-8px) rotate(2deg); }
          50% { transform: translateY(0) rotate(0deg); }
          75% { transform: translateY(8px) rotate(-2deg); }
        }

        @keyframes logo-glow {
          from { 
            filter: drop-shadow(0 0 20px rgba(50, 205, 50, 0.4));
          }
          to { 
            filter: drop-shadow(0 0 30px rgba(255, 215, 0, 0.6));
          }
        }

        @keyframes logo-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes logo-bounce {
          0%, 100% { transform: translateY(0) scale(1); }
          25% { transform: translateY(-15px) scale(1.1); }
          50% { transform: translateY(0) scale(1); }
          75% { transform: translateY(-8px) scale(1.05); }
        }

        /* Enhanced Projects Section */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
          gap: 3rem;
          margin-top: 4rem;
        }

        .project-card {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 25px;
          overflow: hidden;
          border: 2px solid rgba(50, 205, 50, 0.3);
          transition: all 0.5s ease;
          position: relative;
          animation: 
            project-entrance 0.8s ease-out,
            card-breathe 8s ease-in-out infinite;
        }

        @keyframes project-entrance {
          from {
            opacity: 0;
            transform: translateY(30px) rotateX(20deg) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotateX(0) scale(1);
          }
        }

        @keyframes card-breathe {
          0%, 100% { 
            transform: translateY(0) scale(1) rotateZ(0deg);
            box-shadow: 0 5px 15px rgba(50, 205, 50, 0.1);
          }
          50% { 
            transform: translateY(-5px) scale(1.01) rotateZ(0.5deg);
            box-shadow: 0 15px 30px rgba(50, 205, 50, 0.2);
          }
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: 
            linear-gradient(135deg, rgba(50, 205, 50, 0.1), rgba(255, 215, 0, 0.1)),
            radial-gradient(circle at 50% 50%, rgba(255, 215, 0, 0.1) 0%, transparent 70%);
          background-size: 200% 200%, 150% 150%;
          opacity: 0;
          transition: opacity 0.4s ease;
          animation: background-shift 10s ease-in-out infinite;
        }

        @keyframes background-shift {
          0%, 100% { 
            background-position: 0% 0%, 50% 50%;
            transform: scale(1) rotate(0deg);
          }
          50% { 
            background-position: 100% 100%, 0% 0%;
            transform: scale(1.1) rotate(1deg);
          }
        }

        .project-card:hover::before {
          opacity: 1;
        }

        .project-card:hover {
          transform: translateY(-20px) scale(1.02) rotateX(5deg) rotateY(2deg);
          box-shadow: 
            0 30px 60px rgba(50, 205, 50, 0.3),
            0 0 100px rgba(255, 215, 0, 0.2);
          border-color: rgba(255, 215, 0, 0.8);
          animation-play-state: paused;
        }

        .project-content {
          padding: 3rem;
          z-index: 2;
          position: relative;
        }

        .project-title {
          font-size: 2rem;
          color: #ffd700;
          margin-bottom: 1.5rem;
          font-weight: 700;
          animation: project-title-glow 3s ease-in-out infinite alternate;
        }

        @keyframes project-title-glow {
          from { 
            text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
            transform: scale(1);
          }
          to { 
            text-shadow: 0 0 20px rgba(255, 215, 0, 0.8), 0 0 30px rgba(50, 205, 50, 0.3);
            transform: scale(1.02);
          }
        }

        .project-description {
          color: #c8e6c8;
          margin-bottom: 2rem;
          line-height: 1.7;
          font-size: 1.1rem;
          animation: text-fade-in 1s ease-out 0.3s both;
        }

        @keyframes text-fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
        }

        .tech-tag {
          background: linear-gradient(135deg, rgba(255, 215, 0, 0.3), rgba(50, 205, 50, 0.3));
          color: #ffffff;
          padding: 0.5rem 1.2rem;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 600;
          border: 1px solid rgba(255, 215, 0, 0.5);
          animation: tech-shimmer 4s ease-in-out infinite;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .tech-tag::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.6), transparent);
          transition: left 0.5s ease;
        }

        .tech-tag:hover::before {
          left: 100%;
        }

        .tech-tag:hover {
          transform: scale(1.1) translateY(-2px) rotate(2deg);
          box-shadow: 0 5px 15px rgba(255, 215, 0, 0.4);
        }

        @keyframes tech-shimmer {
          0%, 100% { 
            background-position: 0% 50%;
            transform: scale(1);
          }
          50% { 
            background-position: 100% 50%;
            transform: scale(1.02);
          }
        }

        /*Experience Timeline */
        .timeline {
          position: relative;
          margin: 4rem 0;
        }

        .timeline-line {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 4px;
          background: linear-gradient(to bottom, #32cd32, #ffd700, #32cd32);
          transform: translateX(-50%);
          animation: timeline-glow 3s ease-in-out infinite alternate;
        }

        @keyframes timeline-glow {
          from { 
            box-shadow: 0 0 10px rgba(50, 205, 50, 0.5);
            transform: translateX(-50%) scale(1);
          }
          to { 
            box-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
            transform: translateX(-50%) scale(1.2);
          }
        }

        .timeline-item {
          display: flex;
          margin-bottom: 5rem;
          position: relative;
          animation: timeline-item-slide 0.8s ease-out;
        }

        @keyframes timeline-item-slide {
          from {
            opacity: 0;
            transform: translateX(-50px) rotateY(-10deg);
          }
          to {
            opacity: 1;
            transform: translateX(0) rotateY(0);
          }
        }

        .timeline-item:nth-child(even) {
          flex-direction: row-reverse;
        }

        .timeline-item:nth-child(even) .timeline-content {
          animation: timeline-item-slide-right 0.8s ease-out;
        }

        @keyframes timeline-item-slide-right {
          from {
            opacity: 0;
            transform: translateX(50px) rotateY(10deg);
          }
          to {
            opacity: 1;
            transform: translateX(0) rotateY(0);
          }
        }

        .timeline-content {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 3rem;
          width: 45%;
          border: 2px solid rgba(50, 205, 50, 0.3);
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .timeline-content::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at 30% 70%, rgba(255, 215, 0, 0.1) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.4s ease;
          animation: timeline-bg-shift 6s ease-in-out infinite;
        }

        @keyframes timeline-bg-shift {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.2) rotate(5deg); }
        }

        .timeline-content:hover::before {
          opacity: 1;
        }

        .timeline-content:hover {
          transform: scale(1.05) rotateY(5deg) rotateX(2deg);
          box-shadow: 
            0 20px 40px rgba(50, 205, 50, 0.2),
            0 0 60px rgba(255, 215, 0, 0.3);
          border-color: rgba(255, 215, 0, 0.5);
        }

        .timeline-dot {
          position: absolute;
          left: 50%;
          top: 3rem;
          width: 25px;
          height: 25px;
          background: linear-gradient(135deg, #32cd32, #ffd700);
          border-radius: 50%;
          transform: translateX(-50%);
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.6);
          animation: dot-pulse 2s ease-in-out infinite;
        }

        @keyframes dot-pulse {
          0%, 100% { 
            transform: translateX(-50%) scale(1) rotate(0deg);
            box-shadow: 0 0 20px rgba(255, 215, 0, 0.6);
          }
          50% { 
            transform: translateX(-50%) scale(1.2) rotate(180deg);
            box-shadow: 0 0 40px rgba(50, 205, 50, 0.8);
          }
        }

        .job-title {
          color: #ffd700;
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 0.8rem;
          animation: job-title-flicker 4s ease-in-out infinite;
        }

        @keyframes job-title-flicker {
          0%, 100% { 
            opacity: 1;
            text-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
          }
          50% { 
            opacity: 0.8;
            text-shadow: 0 0 20px rgba(255, 215, 0, 0.6);
          }
        }

        .company-date {
          color: #90ee90;
          margin-bottom: 1.5rem;
          font-weight: 600;
          animation: date-glow 3s ease-in-out infinite alternate;
        }

        @keyframes date-glow {
          from { text-shadow: 0 0 5px rgba(144, 238, 144, 0.5); }
          to { text-shadow: 0 0 15px rgba(144, 238, 144, 0.8); }
        }
        
        /* Contact Section */
        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2.5rem;
          margin-top: 4rem;
          perspective: 1200px;
        }

        .contact-item {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 3rem 2rem;
          text-align: center;
          border: 2px solid rgba(50, 205, 50, 0.3);
          transition: all 0.4s ease;
          animation: 
            contact-float 6s ease-in-out infinite,
            contact-glow 8s ease-in-out infinite;
          position: relative;
          overflow: hidden;
          transform-style: preserve-3d;
        }

        @keyframes contact-float {
          0%, 100% { 
            transform: 
              translateY(0) 
              rotate(0deg) 
              rotateX(0deg)
              rotateY(0deg)
              scale(1)
              translateZ(0);
          }
          33% { 
            transform: 
              translateY(-10px)
              rotate(1deg)
              rotateX(2deg)
              rotateY(1deg) 
              scale(1.02)
              translateZ(20px);
          }
          66% { 
            transform: 
              translateY(5px) 
              rotate(-1deg) 
              rotateX(-1deg)
              rotateY(-1deg)
              scale(1.01)
              translateZ(10px);
          }
        }

        @keyframes contact-glow {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(50, 205, 50, 0.2);
          }
          50% { 
            box-shadow: 0 0 40px rgba(255, 215, 0, 0.4);
          }
        }

        .contact-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(255, 215, 0, 0.1) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.4s ease;
          animation: contact-ripple 4s ease-in-out infinite;
          transform-style: preserve-3d;
          pointer-events: none;
        }

        @keyframes contact-ripple {
          0%, 100% { 
            transform: scale(1) rotate(0deg);
            opacity: 0;
          }
          50% { 
            transform: scale(1.2) rotate(5deg);
            opacity: 0.3;
          }
        }

        .contact-item:hover::before {
          opacity: 0.5;
        }

        .contact-item:hover {
          transform: 
            translateY(-25px) 
            scale(1.08) 
            rotateY(15deg) 
            rotateX(10deg)
            translateZ(40px);
          box-shadow: 
            0 40px 80px rgba(50, 205, 50, 0.3),
            0 0 100px rgba(255, 215, 0, 0.4);
          border-color: rgba(255, 215, 0, 0.8);
          animation-play-state: paused;
        }

        .contact-icon {
          font-size: 4rem;
          margin-bottom: 1.5rem;
          animation: 
            icon-spin 8s linear infinite,
            icon-bounce 3s ease-in-out infinite;
          text-shadow: 0 0 20px rgba(255, 215, 0, 0.6);
          filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
          pointer-events: none;
        }

        @keyframes icon-spin {
          from { 
            transform: rotate(0deg) scale(1);
            filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
          }
          to { 
            transform: rotate(360deg) scale(1);
            filter: drop-shadow(0 0 10px rgba(50, 205, 50, 0.5));
          }
        }

        @keyframes icon-bounce {
          0%, 100% { 
            transform: translateY(0) scale(1) rotate(0deg);
          }
          50% { 
            transform: translateY(-10px) scale(1.1) rotate(5deg);
          }
        }

        .contact-icon:hover {
          animation-play-state: paused;
          transform: scale(1.3) rotate(15deg) translateY(-5px);
          text-shadow: 0 0 40px rgba(255, 215, 0, 1);
          filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.8));
        }

        .contact-item h3 {
          color: #ffd700;
          margin-bottom: 1rem;
          font-size: 1.4rem;
          animation: contact-title-glow 3s ease-in-out infinite alternate;
          pointer-events: none;
        }

        @keyframes contact-title-glow {
          from { text-shadow: 0 0 10px rgba(255, 215, 0, 0.3); }
          to { text-shadow: 0 0 20px rgba(255, 215, 0, 0.6); }
        }

        .contact-item a {
          color: #c8e6c8;
          text-decoration: none;
          transition: all 0.3s ease;
          font-weight: 600;
          position: relative;
          z-index: 10;
          display: inline-block;
          padding: 0.5rem;
          border-radius: 8px;
          cursor: pointer;
        }

        .contact-item a:hover,
        .contact-item a:focus {
          color: #ffd700;
          transform: scale(1.1) translateY(-2px);
          text-shadow: 0 0 10px rgba(255, 215, 0, 0.6);
          background: rgba(255, 215, 0, 0.1);
          outline: 2px solid rgba(255, 215, 0, 0.5);
          outline-offset: 2px;
        }

        .contact-item a:active {
          transform: scale(1.05) translateY(-1px);
        }

        /* Mouse Follower */
        .mouse-follower {
          position: fixed;
          width: 20px;
          height: 20px;
          background: radial-gradient(circle, #ffd700, transparent);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transition: transform 0.1s ease;
          animation: follower-pulse 2s ease-in-out infinite;
        }

        @keyframes follower-pulse {
          0%, 100% { 
            transform: scale(1);
            opacity: 0.7;
          }
          50% { 
            transform: scale(1.5);
            opacity: 1;
          }
        }

        /* Animated Text */
        .animated-text {
          display: inline-block;
          animation: text-wave 2s ease-in-out infinite;
          filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.3));
        }

        @keyframes text-wave {
          0%, 100% { 
            transform: translateY(0) scale(1) rotateZ(0deg);
            filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.3));
          }
          50% { 
            transform: translateY(-5px) scale(1.05) rotateZ(1deg);
            filter: drop-shadow(0 0 15px rgba(50, 205, 50, 0.6));
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          /* Fix body overflow and prevent horizontal scrolling */
          body {
            overflow-x: hidden;
            position: relative;
            width: 100%;
          }

          .portfolio {
            width: 100%;
            min-width: 100%;
            overflow-x: hidden;
          }

          /* Enhanced mobile header */
          .header {
            padding: 0.8rem 0;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            width: 100%;
            z-index: 1000;
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.4);
          }

          .header.scrolled {
            padding: 0.6rem 0;
            background: rgba(10, 26, 10, 0.99);
            backdrop-filter: blur(30px);
            box-shadow: 0 4px 25px rgba(0, 0, 0, 0.6);
          }

          .nav {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 0.5rem;
            padding: 0 1rem;
            justify-content: center;
            max-width: 100%;
          }

          .nav-link {
            font-size: 0.9rem;
            padding: 0.4rem 0.8rem;
            white-space: nowrap;
            border-radius: 6px;
          }

          .nav-link.active {
            background: rgba(255, 215, 0, 0.15);
            transform: translateY(-1px);
          }

          .nav-link:hover {
            background: rgba(255, 215, 0, 0.08);
            transform: translateY(-1px);
          }

          /* Add proper top padding to prevent header overlap */
          .hero {
            padding-top: 80px; /* Adjust based on header height */
            min-height: 100vh;
          }

          .section {
            padding: 4rem 1rem;
            scroll-margin-top: 100px; /* Increased offset for better navigation */
          }

          .hero-title {
            font-size: 2.5rem;
            margin-top: 2rem;
          }

          .hero-subtitle {
            font-size: 1rem;
            white-space: nowrap;
            text-align: center;
            width: 0;
            margin: 0 auto 1rem auto;
            border-right: 3px solid #ffd700;
            animation: typewriter-reveal 5s ease-out 1s both;
            overflow: hidden;
            max-width: 90vw;
          }

          .hero-tagline {
            font-size: 1.1rem;
            text-align: center;
            padding: 0 1rem;
          }

          .about-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 2rem;
          }

          .profile-container {
            width: 280px;
            height: 280px;
            margin: 2rem auto;
            position: relative;
          }

          /* Full desktop-like profile effects for mobile */
          .profile-image-photo {
            animation: 
              profile-float-mobile 4s ease-in-out infinite,
              profile-glow-mobile 3s ease-in-out infinite alternate,
              profile-pulse-mobile 6s ease-in-out infinite,
              profile-rotate-mobile 20s linear infinite;
            transform-origin: center center;
            box-shadow: 
              0 0 40px rgba(50, 205, 50, 0.5),
              0 0 80px rgba(255, 215, 0, 0.3),
              inset 0 0 40px rgba(255, 255, 255, 0.1);
            border: 3px solid transparent;
            background: linear-gradient(135deg, #32cd32, #ffd700, #32cd32, #ffd700) border-box;
            background-size: 400% 400%;
            position: relative;
            z-index: 2;
            transition: all 0.3s ease;
          }

          .profile-image-photo:hover {
            animation-play-state: paused;
            transform: scale(1.08) rotateY(10deg) rotateX(3deg);
            box-shadow: 
              0 0 60px rgba(255, 215, 0, 0.7),
              0 0 100px rgba(50, 205, 50, 0.5),
              inset 0 0 60px rgba(255, 255, 255, 0.2);
          }

          .profile-ring {
            position: absolute;
            top: -15px;
            left: -15px;
            right: -15px;
            bottom: -15px;
            border: 2px solid transparent;
            border-radius: 50%;
            background: linear-gradient(45deg, #32cd32, #ffd700, #32cd32, #ffd700, #32cd32) border-box;
            background-size: 400% 400%;
            animation: 
              ring-rotate-mobile 8s linear infinite,
              ring-pulse-mobile 4s ease-in-out infinite,
              ring-gradient-mobile 6s ease-in-out infinite;
            z-index: 1;
          }

          /* Full desktop-like animations adapted for mobile */
          @keyframes profile-float-mobile {
            0%, 100% { 
              transform: translateY(0) rotate(0deg);
            }
            25% { 
              transform: translateY(-12px) rotate(3deg);
            }
            50% { 
              transform: translateY(0) rotate(0deg);
            }
            75% { 
              transform: translateY(12px) rotate(-3deg);
            }
          }

          @keyframes profile-glow-mobile {
            0% { 
              box-shadow: 
                0 0 40px rgba(50, 205, 50, 0.5), 
                0 0 80px rgba(255, 215, 0, 0.3);
            }
            100% { 
              box-shadow: 
                0 0 60px rgba(255, 215, 0, 0.6), 
                0 0 100px rgba(50, 205, 50, 0.4);
            }
          }

          @keyframes profile-pulse-mobile {
            0%, 100% { 
              transform: scale(1);
            }
            50% { 
              transform: scale(1.04);
            }
          }

          @keyframes profile-rotate-mobile {
            0% { 
              filter: hue-rotate(0deg);
            }
            100% { 
              filter: hue-rotate(360deg);
            }
          }

          @keyframes ring-rotate-mobile {
            from { 
              transform: rotate(0deg);
            }
            to { 
              transform: rotate(360deg);
            }
          }

          @keyframes ring-pulse-mobile {
            0%, 100% { 
              transform: rotate(0deg) scale(1);
              opacity: 0.8;
            }
            50% { 
              transform: rotate(180deg) scale(1.08);
              opacity: 1;
            }
          }

          @keyframes ring-gradient-mobile {
            0%, 100% { 
              background-position: 0% 50%;
            }
            50% { 
              background-position: 100% 50%;
            }
          }

          /* Fix timeline for mobile */
          .timeline {
            position: relative;
            margin: 2rem 0;
            padding-left: 50px; /* Add padding to accommodate dots */
          }

          .timeline-line {
            left: 20px;
            width: 2px;
            position: absolute;
          }

          .timeline-item {
            flex-direction: column !important;
            margin-left: 0; /* Remove margin since timeline has padding */
            margin-bottom: 3rem;
            position: relative;
          }

          .timeline-content {
            width: 100%;
            padding: 2rem 1.5rem;
            margin-left: 0;
            position: relative;
          }

          .timeline-dot {
            left: 20px !important;
            top: 2rem;
            width: 15px;
            height: 15px;
            position: absolute;
            transform: translateX(-50%);
            z-index: 10;
            margin-left: -50px; /* Pull it back to align with line */
          }

          .cta-buttons {
            flex-direction: column;
            align-items: center;
            gap: 1rem;
          }

          .btn {
            width: 200px;
            text-align: center;
          }

          .skills-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .skill-card {
            padding: 2rem 1.5rem;
          }

          .projects-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .project-card {
            margin: 0;
          }

          .project-content {
            padding: 2rem 1.5rem;
          }

          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .contact-item {
            padding: 2rem 1rem;
          }

          .contact-icon {
            font-size: 3rem;
          }

          .section-title {
            font-size: 2.5rem;
            margin-bottom: 2rem;
          }

          /* Fix text sizing for mobile */
          .about-text {
            font-size: 1rem;
            line-height: 1.6;
          }

          .project-description {
            font-size: 1rem;
            line-height: 1.6;
          }

          /* Reduce animation intensity on mobile */
          .skill-tag:hover {
            transform: scale(1.05) translateY(-2px);
          }

          .contact-item:hover {
            transform: translateY(-10px) scale(1.02);
          }

          .project-card:hover {
            transform: translateY(-10px) scale(1.01);
          }

          /* Improve touch targets */
          .nav-link,
          .btn,
          .contact-item a {
            min-height: 44px;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          /* Disable some complex animations on mobile for performance */
          .hero-content {
            animation: none;
          }

          /* Remove the old profile animation override */

          /* Fix mouse follower on mobile (hide it) */
          .mouse-follower {
            display: none;
          }

          /* Ensure no horizontal overflow */
          * {
            max-width: 100%;
            box-sizing: border-box;
          }

          /* Fix any potential width issues */
          .hero-subtitle,
          .hero-tagline,
          .about-text,
          .project-description {
            max-width: 100%;
            word-wrap: break-word;
            overflow-wrap: break-word;
          }
        }

        /* Additional mobile fixes for very small screens */
        @media (max-width: 480px) {
          .nav {
            gap: 0.3rem;
          }

          .nav-link {
            font-size: 0.8rem;
            padding: 0.3rem 0.6rem;
          }

          .hero-title {
            font-size: 2rem;
          }

          .section-title {
            font-size: 2rem;
          }

          .skill-card,
          .project-content,
          .timeline-content {
            padding: 1.5rem 1rem;
          }

          .contact-item {
            padding: 1.5rem 0.8rem;
          }
        }
      `}</style>

      {/* Subtle Enhanced Background */}
      <div className="bg-particles">
        {/* Reduced Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              animationDelay: `${Math.random() * 30}s`,
              animationDuration: `${Math.random() * 20 + 15}s`,
            }}
          />
        ))}
        
        {/* Subtle Geometric Shapes */}
        {[...Array(3)].map((_, i) => (
          <div
            key={`shape-${i}`}
            className="floating-shape"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${Math.random() * 25 + 20}s`,
            }}
          />
        ))}
        
        {/* Minimal Pulsing Orbs */}
        {[...Array(2)].map((_, i) => (
          <div
            key={`orb-${i}`}
            className="pulsing-orb"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 8 + 12}s`,
            }}
          />
        ))}
      </div>

      {/* Enhanced Mouse Follower */}
      <div
        className="mouse-follower"
        style={{
          left: mousePos.x - 10,
          top: mousePos.y - 10,
        }}
      />

      {/* Header - Always accompanies the user for better navigation */}
      <header className="header">
        <nav className="nav">
          {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={`nav-link ${currentSection === item ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item);
              }}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title" ref={textRef}>
            Sean-Robert Ntonya
          </h1>
          <div className="hero-subtitle">
            Software Engineer | Cloud Engineer | IoT Engineer
          </div>
          <p className="hero-tagline">
            <span className="animated-text">Building</span>{' '}
            <span className="animated-text" style={{ animationDelay: '0.2s' }}>
              scalable
            </span>{' '}
            <span className="animated-text" style={{ animationDelay: '0.4s' }}>
              solutions
            </span>{' '}
            <span className="animated-text" style={{ animationDelay: '0.6s' }}>
              with
            </span>{' '}
            <span className="animated-text" style={{ animationDelay: '0.8s' }}>
              cutting-edge
            </span>{' '}
            <span className="animated-text" style={{ animationDelay: '1s' }}>
              technologies
            </span>
          </p>
          <div className="cta-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="profile-container" ref={imageRef}>
            <img
              src="/images/sean-profile.jpg"
              alt="Sean-Robert Ntonya"
              className="profile-image-photo"
            />
            <div className="profile-ring"></div>
          </div>
          <div className="about-text">
            <p>
              I'm a <span className="highlight">BSc (Hons) Computing graduate</span> with first-class honours from The National
              College of Ireland, with a specialisation in{' '}
              <span className="highlight">Software Engineering</span>,{' '}
              <span className="highlight">IoT Engineering</span>,{' '}
              <span className="highlight">Cloud Technologies</span>, and {' '}
              <span className="highlight">AI Engineering</span>.
            </p>

            <p>
              With hands-on experience in{' '}
              <span className="highlight">cloud-native architectures, CI/CD pipelines, and microservices</span>,
              I'm passionate about creating innovative IT solutions that drive business transformation. My recent
              internship at RapidRatings allowed me to refactor legacy systems and deploy scalable applications
              using modern DevOps practices.
            </p>

            <p>
              Currently finished developing <span className="highlight">EcoDetect</span>, an AI-powered IoT application
              for real-time carbon footprint monitoring, combining my technical skills with my commitment to
              sustainability.
            </p>

            <p>
              When I'm not coding and inventing new products, you'll find me <span className="highlight">composing music</span> across
              various instruments or <span className="highlight">reading books</span> to stay intellectually curious.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {[
            {
              title: 'Programming Languages',
              skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Go', 'Ruby', 'C++', 'C#'],
            },
            {
              title: 'Frontend Development',
              skills: ['React', 'React Native', 'jQuery', 'HTML5', 'CSS3', 'Responsive Design', 'Progressive Web Apps', 'UI/UX Design'],
            },
            {
              title: 'Backend & APIs',
              skills: ['Django', 'Flask', 'Spring Boot', 'Ruby on Rails', 'Node.js', 'Express.js', 'RESTful APIs', 'GraphQL', 'gRPC'],
            },
            {
              title: 'Cloud & Infrastructure',
              skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'CloudFormation', 'Microservices', 'Load Balancing', 'Auto Scaling'],
            },
            {
              title: 'DevOps & Monitoring',
              skills: ['Jenkins', 'CI/CD', 'DataDog', 'Git/GitHub', 'Infrastructure as Code', 'Container Orchestration', 'Deployment Automation'],
            },
            {
              title: 'Databases & Analytics',
              skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Neo4j', 'DynamoDB', 'Elasticsearch', 'SQL Alchemy', 'Data Analysis', 'Database Design'],
            },
            {
              title: 'AI/ML & Emerging Tech',
              skills: ['Machine Learning', 'AI Integration', 'Computer Vision', 'AR/VR', 'ARCore/ARKit', 'Natural Language Processing', 'Amazon Bedrock'],
            },
            {
              title: 'IoT & Hardware',
              skills: ['Raspberry Pi', 'IoT Architecture', 'Sensor Integration', 'Real-time Systems', 'Edge Computing', 'Hardware Programming', 'Embedded Systems'],
            },
            {
              title: 'Testing & Quality Assurance',
              skills: ['Unit Testing', 'Integration Testing', 'Test Automation', 'Code Review', 'Performance Optimization', 'Security Best Practices', 'TDD/BDD'],
            },
            {
              title: 'Project Management & Leadership',
              skills: ['Agile/SCRUM', 'Jira', 'Technical Documentation', 'Mentoring', 'Team Collaboration', 'Stakeholder Management'],
            },
          ].map((category, index) => (
            <div key={index} className="skill-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <h3 className="skill-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, skillIndex) => {
                  const iconSrc = techIcons[skill];
                  const isEmoji = typeof iconSrc === 'string' && iconSrc.length <= 2;
                  
                  return (
                    <span
                      key={skillIndex}
                      className="skill-tag"
                      style={{ animationDelay: `${skillIndex * 0.1}s` }}
                    >
                      {isEmoji ? (
                        <span className="tech-icon-emoji">{iconSrc}</span>
                      ) : (
                        <img
                          src={iconSrc}
                          alt={`${skill} logo`}
                          className="tech-icon"
                          onError={(e) => {
                            // Fallback to emoji if the logo fails to load
                            const fallbackEmoji = '⚡';
                            e.target.style.display = 'none';
                            const emojiSpan = document.createElement('span');
                            emojiSpan.className = 'tech-icon-emoji';
                            emojiSpan.textContent = fallbackEmoji;
                            e.target.parentNode.insertBefore(emojiSpan, e.target.nextSibling);
                          }}
                        />
                      )}
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-content">
              <div className="project-logo">
                <img
                  src="/images/ecodetect-logo.png"
                  alt="EcoDetect Logo"
                  className="project-logo-img"
                />
              </div>
              <h3 className="project-title">EcoDetect - IoT AI Carbon Footprint System</h3>
              <p className="project-description">
                Advanced IoT AI generative device system with multi-device Raspberry Pi communication for real-time
                carbon footprint monitoring. Features comprehensive AWS integration including Lambda, IoT Core, Bedrock AI,
                SNS, SES, and DynamoDB. Processes sensor data through machine learning algorithms to provide predictive insights,
                automated notifications, and personalised recommendations for reducing environmental impact across
                homeowners and agricultural industries.
              </p>
              <div className="project-tech">
                {['Flask', 'MongoDB', 'Python', 'AWS Lambda', 'AWS IoT Core', 'AWS Bedrock AI', 'Raspberry Pi', 'AWS DynamoDB', 'AWS Cognito', 'AWS SNS', 'AWS SES', 'AWS S3'].map(
                  (tech, index) => {
                    const iconSrc = techIcons[tech] || '⚡';
                    const isEmoji = typeof iconSrc === 'string' && iconSrc.length <= 2;
                    
                    return (
                      <span key={index} className="tech-tag" style={{ animationDelay: `${index * 0.1}s` }}>
                        {isEmoji ? (
                          <span className="tech-icon-emoji">{iconSrc}</span>
                        ) : (
                          <img
                            src={iconSrc}
                            alt={`${tech} logo`}
                            className="tech-icon"
                            onError={(e) => {
                              // Fallback to emoji if the logo fails to load
                              const fallbackEmoji = '⚡';
                              e.target.style.display = 'none';
                              const emojiSpan = document.createElement('span');
                              emojiSpan.className = 'tech-icon-emoji';
                              emojiSpan.textContent = fallbackEmoji;
                              e.target.parentNode.insertBefore(emojiSpan, e.target.nextSibling);
                            }}
                          />
                        )}
                        {tech}
                      </span>
                    );
                  }
                )}
              </div>
            </div>
          </div>
          <div className="project-card">
            <div className="project-content">
              <div className="project-logo">
                <img
                  src="/images/toura-logo.png"
                  alt="Toura Logo"
                  className="project-logo-img"
                />
              </div>
              <h3 className="project-title">Toura - Virtual Travel Companion (AR & AI)</h3>
              <p className="project-description">
                Currently developing an innovative mobile application combining Augmented Reality and Artificial Intelligence
                to enhance travel experiences. Features personalised AI-powered itineraries, real-time AR tours of landmarks,
                instant language translation, and location-based recommendations. Built with scalable AWS infrastructure supporting
                freemium business models with premium AR content.
              </p>
              <div className="project-tech">
                {['React Native', 'Java Spring Boot', 'Amazon SageMaker', 'Amazon RDS', 'Amazon Translate', 'Amazon Comprehend', 'AWS DynamoDB', 'Docker', 'AWS Amplify', 'Amazon Rekognition', 'Redis', 'AWS Lambda', 'AWS EC2', 'AWS S3', 'AWS CloudFront', 'AWS Cognito', 'AWS Elastic Beanstalk', 'AWS API Gateway', 'ARCore/ARKit', 'ViroReact'].map((tech, index) => {
                  const iconSrc = techIcons[tech] || '⚡';
                  const isEmoji = typeof iconSrc === 'string' && iconSrc.length <= 2;
                  
                  return (
                    <span key={index} className="tech-tag" style={{ animationDelay: `${index * 0.1}s` }}>
                      {isEmoji ? (
                        <span className="tech-icon-emoji">{iconSrc}</span>
                      ) : (
                        <img
                          src={iconSrc}
                          alt={`${tech} logo`}
                          className="tech-icon"
                          onError={(e) => {
                            // Fallback to emoji if the logo fails to load
                            const fallbackEmoji = '⚡';
                            e.target.style.display = 'none';
                            const emojiSpan = document.createElement('span');
                            emojiSpan.className = 'tech-icon-emoji';
                            emojiSpan.textContent = fallbackEmoji;
                            e.target.parentNode.insertBefore(emojiSpan, e.target.nextSibling);
                          }}
                        />
                      )}
                      {tech}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          <div className="timeline-line"></div>
          <div className="timeline-item">
            <div className="timeline-content">
              <div className="job-title">Teaching and Lab Assistant</div>
              <div className="company-date">National College of Ireland | Sep 2024 - Present</div>
              <p>
                Assisted students with lab exercises in databases, algorithms and data structures, data analysis, and networking.
                Provided one-to-one support and fostered collaborative learning environments while helping students
                understand IT infrastructure fundamentals and cloud computing concepts.
              </p>
            </div>
            <div className="timeline-dot"></div>
          </div>
          <div className="timeline-item">
            <div className="timeline-content">
              <div className="job-title">Software Engineer Intern</div>
              <div className="company-date">RapidRatings | Jan 2024 - Aug 2024</div>
              <p>
                Refactored legacy systems, migrating PHP code to Python APIs using Django. Deployed scalable
                microservices using Docker and Kubernetes on AWS. Automated CI/CD pipelines using Jenkins,
                streamlining deployment processes and ensuring seamless production releases with 99% uptime. Additionally,
                conducted code reviews and collaborated with senior developers for software releases.
              </p>
            </div>
            <div className="timeline-dot"></div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-grid">
          <div className="contact-item">
            <div className="contact-icon">📧</div>
            <h3>Email</h3>
            <a 
              href="mailto:seanrobertblitzntonya@gmail.com"
              aria-label="Send email to Sean-Robert"
              onClick={(e) => {
                console.log('Email Clicked');
              }}
            >
              seanrobertblitzntonya@gmail.com
            </a>
          </div>
          <div className="contact-item">
            <div className="contact-icon">💼</div>
            <h3>LinkedIn</h3>
            <a 
              href="https://www.linkedin.com/in/sean-robert-ntonya" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Visit My LinkedIn profile"
              onClick={(e) => {
                console.log('LinkedIn clicked');
              }}
            >
              sean-robert-ntonya
            </a>
          </div>
          <div className="contact-item">
            <div className="contact-icon">💻</div>
            <h3>GitHub</h3>
            <a 
              href="https://github.com/SanRob1325" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Visit My GitHub profile"
              onClick={(e) => {
                console.log('GitHub clicked');
              }}
            >
              SanRob1325
            </a>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📱</div>
            <h3>Phone</h3>
            <a 
              href="tel:+353879684085"
              aria-label="Call My Number"
              onClick={(e) => {
                console.log('Phone clicked');
              }}
            >
              087 968 4085
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;