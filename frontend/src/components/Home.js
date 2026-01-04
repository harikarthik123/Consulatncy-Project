import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';
import Navbar from './Navbar';
import './Home.css';

// Enhanced 3D Laptop Model Component with more details
function LaptopModel() {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      // Subtle rotation animation
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });
  
  return (
    <group ref={groupRef}>
      {/* Base Chassis */}
      <mesh position={[0, -0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.1, 1.8]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Base Top Surface */}
      <mesh position={[0, -0.25, 0]} castShadow>
        <boxGeometry args={[2.4, 0.05, 1.7]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Keyboard Area */}
      <mesh position={[0, -0.25, 0]} castShadow>
        <boxGeometry args={[2.3, 0.05, 1.6]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Keyboard Keys */}
      {Array.from({ length: 12 }).map((_, i) => {
        const row = Math.floor(i / 4);
        const col = i % 4;
        return (
          <mesh
            key={i}
            position={[-0.8 + col * 0.5, -0.22, -0.4 + row * 0.3]}
            castShadow
          >
            <boxGeometry args={[0.4, 0.03, 0.25]} />
            <meshStandardMaterial color="#0a0a0a" metalness={0.3} roughness={0.7} />
          </mesh>
        );
      })}
      
      {/* Trackpad */}
      <mesh position={[0.6, -0.22, 0.3]} castShadow>
        <boxGeometry args={[0.8, 0.02, 0.6]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.4} roughness={0.6} />
      </mesh>
      
      {/* Screen Hinge */}
      <mesh position={[0, -0.2, -0.85]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.3, 16]} />
        <meshStandardMaterial color="#333" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Screen */}
      <mesh 
        position={[0, 0.4, -0.2]} 
        rotation={[-0.3, 0, 0]}
        castShadow
      >
        <boxGeometry args={[2.2, 1.4, 0.05]} />
        <meshStandardMaterial color="#000" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Screen Bezel */}
      <mesh position={[0, 0.4, -0.17]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[2.25, 1.45, 0.02]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.95} roughness={0.05} />
      </mesh>
      
      {/* Screen Display */}
      <mesh position={[0, 0.4, -0.15]} rotation={[-0.3, 0, 0]}>
        <planeGeometry args={[2.1, 1.3]} />
        <meshStandardMaterial>
          <primitive attach="map" object={new THREE.CanvasTexture(createDisplay())} />
        </meshStandardMaterial>
      </mesh>
      
      {/* Logo with glow */}
      <mesh position={[0, -0.35, 0.85]} castShadow>
        <boxGeometry args={[0.3, 0.05, 0.1]} />
        <meshStandardMaterial 
          color="#667eea" 
          emissive="#667eea" 
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

function createDisplay() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  
  // Animated gradient background
  const gradient = ctx.createLinearGradient(0, 0, 512, 512);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(0.5, '#764ba2');
  gradient.addColorStop(1, '#667eea');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);
  
  // Text with shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 2;
  ctx.fillStyle = 'white';
  ctx.font = 'bold 48px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('TechStore', 256, 200);
  ctx.font = '24px Arial';
  ctx.fillText('3D Ecommerce Experience', 256, 250);
  
  return canvas;
}

const Home = () => {
  const heroTextRef = useRef(null);
  const featureCardsRef = useRef([]);
  
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (heroTextRef.current) {
      observer.observe(heroTextRef.current);
    }
    
    featureCardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-container">
      <Navbar />
      
      {/* Hero Section with 3D */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text" ref={heroTextRef}>
            <h1 className="hero-title animate-fade-in-up">
              Welcome to <span className="gradient-text animate-gradient">TechStore</span>
            </h1>
            <p className="hero-subtitle animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Experience the future of online shopping with immersive 3D product visualization
            </p>
            <p className="hero-description animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              Browse our collection of Computers, Laptops, PC Components, and CCTV Systems.
              Click on any product to explore it in stunning 3D detail.
            </p>
            <div className="hero-buttons animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <Link to="/products" className="btn-primary animate-hover-glow">
                Explore Products
              </Link>
              <Link to="/products" className="btn-secondary">
                View Catalog
              </Link>
            </div>
          </div>
          
          <div className="hero-3d animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <Canvas
              shadows
              camera={{ position: [5, 3, 5], fov: 50 }}
              style={{ width: '100%', height: '100%' }}
            >
              <PerspectiveCamera makeDefault position={[5, 3, 5]} />
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
              <pointLight position={[-10, -10, -5]} intensity={0.5} />
              <pointLight position={[5, 5, 5]} intensity={0.3} color="#667eea" />
              
              <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <LaptopModel />
              </Float>
              
              <Environment preset="city" />
              <OrbitControls
                enableZoom={true}
                enablePan={false}
                minDistance={4}
                maxDistance={10}
                autoRotate
                autoRotateSpeed={1}
                enableDamping
                dampingFactor={0.05}
              />
            </Canvas>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <h2 className="section-title animate-fade-in-up">Why Choose TechStore?</h2>
          <div className="features-grid">
            {[
              { icon: '🎮', title: '3D Product View', desc: 'Interact with products in stunning 3D. Rotate, zoom, and explore every detail.' },
              { icon: '⚡', title: 'Fast Delivery', desc: 'Quick and secure shipping to your doorstep. Track your orders in real-time.' },
              { icon: '🔒', title: 'Secure Payments', desc: 'Multiple payment options with bank-level security and encryption.' },
              { icon: '🛡️', title: 'Warranty Protection', desc: 'All products come with manufacturer warranty and our support guarantee.' }
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="feature-card animate-fade-in-up"
                ref={(el) => (featureCardsRef.current[idx] = el)}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="feature-icon animate-bounce-slow">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="categories-container">
          <h2 className="section-title animate-fade-in-up">Shop by Category</h2>
          <div className="categories-grid">
            {[
              { icon: '💻', title: 'Laptops', desc: 'Gaming & Professional', category: 'Laptops' },
              { icon: '🖥️', title: 'Computers', desc: 'Desktops & Workstations', category: 'Computers' },
              { icon: '🔧', title: 'PC Components', desc: 'GPUs, CPUs & More', category: 'PC Components' },
              { icon: '📹', title: 'CCTV Systems', desc: 'Security & Surveillance', category: 'CCTV' }
            ].map((cat, idx) => (
              <Link 
                key={idx}
                to={`/products?category=${cat.category}`} 
                className="category-card animate-scale-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="category-icon animate-rotate-slow">{cat.icon}</div>
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
