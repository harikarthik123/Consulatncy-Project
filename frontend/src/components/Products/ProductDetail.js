import React, { useState, Suspense, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Float, Html, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { getProductById } from '../../data/sampleProducts';
import Navbar from '../Navbar';
import './ProductDetail.css';

// Animated rotating fan component
function RotatingFan({ position, speed = 2 }) {
  const meshRef = useRef();
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += delta * speed;
    }
  });
  return (
    <mesh ref={meshRef} position={position} rotation={[0, 0, 0]} castShadow>
      <cylinderGeometry args={[0.3, 0.3, 0.05, 32]} />
      <meshStandardMaterial color="#333" metalness={0.7} roughness={0.3} />
    </mesh>
  );
}

// Enhanced Laptop 3D Model
function Laptop3D() {
  const groupRef = useRef();
  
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
      
      {/* Individual Keyboard Keys */}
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
        <meshStandardMaterial color="#667eea" emissive="#667eea" emissiveIntensity={0.5} />
      </mesh>
      
      {/* Logo */}
      <mesh position={[0, -0.35, 0.85]} castShadow>
        <boxGeometry args={[0.3, 0.05, 0.1]} />
        <meshStandardMaterial color="#667eea" emissive="#667eea" emissiveIntensity={0.8} />
      </mesh>
      
      {/* Ports */}
      {[-0.8, 0.8].map((x, i) => (
        <mesh key={i} position={[x, -0.3, 0.9]} castShadow>
          <boxGeometry args={[0.15, 0.05, 0.1]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

// Enhanced GPU 3D Model
function GPU3D() {
  const fanRef1 = useRef();
  const fanRef2 = useRef();
  const fanRef3 = useRef();
  
  useFrame((state, delta) => {
    if (fanRef1.current) fanRef1.current.rotation.z += delta * 5;
    if (fanRef2.current) fanRef2.current.rotation.z += delta * 5;
    if (fanRef3.current) fanRef3.current.rotation.z += delta * 5;
  });
  
  return (
    <group>
      {/* Main PCB */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.3, 1.2]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Heatsink */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[2.3, 0.1, 1.0]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.95} roughness={0.05} />
      </mesh>
      
      {/* Heatsink Fins */}
      {Array.from({ length: 15 }).map((_, i) => (
        <mesh key={i} position={[-1.1 + (i * 0.15), 0.25, 0]} castShadow>
          <boxGeometry args={[0.1, 0.3, 1.0]} />
          <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
      
      {/* Rotating Fans */}
      <mesh ref={fanRef1} position={[-0.8, 0, 0]} rotation={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.05, 32]} />
        <meshStandardMaterial color="#333" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh ref={fanRef2} position={[0, 0, 0]} rotation={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.05, 32]} />
        <meshStandardMaterial color="#333" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh ref={fanRef3} position={[0.8, 0, 0]} rotation={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.05, 32]} />
        <meshStandardMaterial color="#333" metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* PCIe Connector */}
      <mesh position={[0, -0.2, -0.6]} castShadow>
        <boxGeometry args={[0.3, 0.15, 0.4]} />
        <meshStandardMaterial color="#ffaa00" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Power Connectors */}
      {[0.6, 1.0].map((z, i) => (
        <mesh key={i} position={[1.0, 0, z]} castShadow>
          <boxGeometry args={[0.2, 0.15, 0.2]} />
          <meshStandardMaterial color="#ff0000" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      
      {/* RGB Strip */}
      <mesh position={[0, 0.25, 0.6]}>
        <boxGeometry args={[2.4, 0.05, 0.1]} />
        <meshStandardMaterial 
          color="#667eea" 
          emissive="#667eea" 
          emissiveIntensity={1.5}
        />
      </mesh>
      
      {/* Brand Logo */}
      <mesh position={[0, 0.3, 0.5]}>
        <planeGeometry args={[0.4, 0.2]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

// Enhanced Camera 3D Model
function Camera3D() {
  const ledRef = useRef();
  
  useFrame((state) => {
    if (ledRef.current) {
      ledRef.current.material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.3;
    }
  });
  
  return (
    <group>
      {/* Main Body */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.8, 1.2]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Body Details */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[0.7, 0.2, 1.0]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Lens Housing */}
      <mesh position={[0, 0, 0.6]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.2, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Lens */}
      <mesh position={[0, 0, 0.7]}>
        <cylinderGeometry args={[0.35, 0.35, 0.05, 32]} />
        <meshStandardMaterial color="#000" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Lens Glass */}
      <mesh position={[0, 0, 0.72]}>
        <cylinderGeometry args={[0.32, 0.32, 0.02, 32]} />
        <meshStandardMaterial 
          color="#1a1a3a" 
          metalness={0.95} 
          roughness={0.05}
          transparent
          opacity={0.7}
        />
      </mesh>
      
      {/* IR LEDs (Animated) */}
      {[-0.2, 0.2].map((x, i) => (
        <mesh key={i} ref={i === 0 ? ledRef : null} position={[x, 0.3, 0.5]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial 
            color="#ff0000" 
            emissive="#ff0000" 
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
      
      {/* Mount Bracket */}
      <mesh position={[0, -0.5, 0]} castShadow>
        <boxGeometry args={[0.6, 0.2, 0.6]} />
        <meshStandardMaterial color="#333" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Status LED */}
      <mesh position={[0.3, 0.3, 0.3]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

// Enhanced Desktop 3D Model
function Desktop3D() {
  const fanRefs = [useRef(), useRef(), useRef()];
  
  useFrame((state, delta) => {
    fanRefs.forEach(ref => {
      if (ref.current) {
        ref.current.rotation.z += delta * 3;
      }
    });
  });
  
  return (
    <group>
      {/* Main Case */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[2, 3, 1]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Front Panel */}
      <mesh position={[0, 0, 0.51]} castShadow>
        <boxGeometry args={[1.8, 2.8, 0.02]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Side Panel (Tempered Glass) */}
      <mesh position={[-1.05, 0, 0]}>
        <boxGeometry args={[0.05, 2.8, 0.9]} />
        <meshStandardMaterial 
          color="#667eea" 
          opacity={0.2} 
          transparent
          metalness={0.95}
          roughness={0.05}
        />
      </mesh>
      
      {/* RGB Fans (Rotating) */}
      {[0, -0.8, 0.8].map((y, i) => (
        <group key={i} position={[-0.8, y, 0]}>
          <mesh ref={fanRefs[i]} rotation={[0, 0, 0]} castShadow>
            <cylinderGeometry args={[0.25, 0.25, 0.1, 32]} />
            <meshStandardMaterial color="#333" metalness={0.7} roughness={0.3} />
          </mesh>
          {/* RGB Ring */}
          <mesh position={[0, 0, 0.06]}>
            <torusGeometry args={[0.25, 0.02, 16, 32]} />
            <meshStandardMaterial 
              color="#667eea" 
              emissive="#667eea" 
              emissiveIntensity={1.5}
            />
          </mesh>
        </group>
      ))}
      
      {/* RGB Strip */}
      <mesh position={[-1.02, 0, 0]}>
        <boxGeometry args={[0.02, 2.6, 0.02]} />
        <meshStandardMaterial 
          color="#667eea" 
          emissive="#667eea" 
          emissiveIntensity={2}
        />
      </mesh>
      
      {/* Power Button */}
      <mesh position={[0.7, 1.2, 0.51]}>
        <cylinderGeometry args={[0.08, 0.08, 0.05, 16]} />
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.5} />
      </mesh>
      
      {/* USB Ports */}
      {[0.3, 0.5, 0.7].map((y, i) => (
        <mesh key={i} position={[0.7, y, 0.51]} castShadow>
          <boxGeometry args={[0.15, 0.1, 0.05]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
      
      {/* Motherboard Glow */}
      <mesh position={[0.5, 0, 0]}>
        <boxGeometry args={[1.5, 2.5, 0.8]} />
        <meshStandardMaterial 
          color="#001122" 
          emissive="#001144" 
          emissiveIntensity={0.3}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

function ModelViewer({ modelType }) {
  const ModelComponent = {
    laptop: Laptop3D,
    gpu: GPU3D,
    camera: Camera3D,
    desktop: Desktop3D
  }[modelType] || Laptop3D;

  return (
    <Canvas
      shadows
      camera={{ position: [5, 3, 5], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
    >
      <PerspectiveCamera makeDefault position={[5, 3, 5]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={0.8} castShadow />
      <pointLight position={[5, 5, 5]} intensity={0.3} color="#667eea" />
      
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
        <Suspense fallback={null}>
          <ModelComponent />
        </Suspense>
      </Float>
      
      <Environment preset="city" />
      <OrbitControls
        enableZoom={true}
        enablePan={true}
        minDistance={3}
        maxDistance={10}
        autoRotate={false}
        enableDamping
        dampingFactor={0.05}
      />
    </Canvas>
  );
}

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [show3D, setShow3D] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!product) {
    return (
      <div className="product-detail-page">
        <Navbar />
        <div className="not-found">
          <h2>Product Not Found</h2>
          <Link to="/products" className="back-btn">Back to Products</Link>
        </div>
      </div>
    );
  }

  const finalPrice = product.price * (1 - product.discount / 100);

  return (
    <div className="product-detail-page animate-fade-in">
      <Navbar />
      <div className="product-detail-container">
        <button onClick={() => navigate(-1)} className="back-button animate-slide-in-left">
          ← Back
        </button>

        <div className="product-detail-content">
          {/* Image Gallery */}
          <div className="product-images animate-slide-in-right">
            <div className="main-image">
              {!imageLoaded && <div className="image-skeleton" />}
              <img 
                src={product.images[selectedImage]} 
                alt={product.name}
                onLoad={() => setImageLoaded(true)}
                className={imageLoaded ? 'loaded' : ''}
              />
              {product.has3D && (
                <button 
                  className="view-3d-btn animate-pulse-slow" 
                  onClick={() => setShow3D(!show3D)}
                >
                  {show3D ? '📷 View Images' : '🎮 View in 3D'}
                </button>
              )}
            </div>
            {!show3D && (
              <div className="image-thumbnails">
                {product.images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    className={`${selectedImage === idx ? 'active' : ''} animate-scale-in`}
                    style={{ animationDelay: `${idx * 0.1}s` }}
                    onClick={() => setSelectedImage(idx)}
                  />
                ))}
              </div>
            )}
            {show3D && product.has3D && (
              <div className="viewer-3d-container animate-fade-in">
                <ModelViewer modelType={product.modelType} />
                <div className="controls-3d-hint animate-bounce-slow">
                  <p>🖱️ Left Click + Drag: Rotate | Scroll: Zoom | Right Click + Drag: Pan</p>
                </div>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="product-info-section animate-slide-in-left">
            <span className="product-category-badge animate-scale-in">{product.category}</span>
            <h1 className="product-title animate-fade-in-up">{product.name}</h1>
            
            <div className="product-rating-section animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="stars-large">★★★★★</div>
              <span className="rating-large">{product.rating}</span>
              <span className="reviews-count">({product.reviews} reviews)</span>
            </div>

            <div className="product-price-section animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {product.discount > 0 && (
                <span className="original-price-large">₹{product.price.toLocaleString('en-IN')}</span>
              )}
              <span className="current-price-large">₹{finalPrice.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              {product.discount > 0 && (
                <span className="discount-percent animate-pulse">Save {product.discount}%</span>
              )}
            </div>

            <div className="product-stock-section animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              {product.stock > 0 ? (
                <span className="stock-badge in-stock">✓ In Stock ({product.stock} available)</span>
              ) : (
                <span className="stock-badge out-of-stock">Out of Stock</span>
              )}
            </div>

            <div className="product-description animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            <div className="product-specs animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <h3>Specifications</h3>
              <div className="specs-grid">
                {Object.entries(product.specs).map(([key, value], idx) => (
                  <div 
                    key={key} 
                    className="spec-item animate-slide-in-up"
                    style={{ animationDelay: `${0.6 + idx * 0.05}s` }}
                  >
                    <span className="spec-label">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                    <span className="spec-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="product-warranty animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
              <span className="warranty-icon">🛡️</span>
              <span>Warranty: {product.warranty}</span>
            </div>

            <div className="product-actions animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <button className="add-to-cart-btn">Add to Cart</button>
              <button className="buy-now-btn">Buy Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
