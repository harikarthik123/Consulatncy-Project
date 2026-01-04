export const sampleProducts = [
  // Laptops
  {
    id: 1,
    name: "Gaming Laptop Pro X1",
    category: "Laptops",
    price: 108000,
    discount: 15,
    stock: 25,
    rating: 4.8,
    reviews: 324,
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800"
    ],
    description: "High-performance gaming laptop with RTX 4070, Intel i7-13700H, 16GB RAM, 1TB SSD. Perfect for gaming and professional work.",
    specs: {
      processor: "Intel Core i7-13700H",
      graphics: "NVIDIA RTX 4070",
      memory: "16GB DDR5",
      storage: "1TB NVMe SSD",
      display: "15.6\" FHD 144Hz",
      battery: "90Wh"
    },
    warranty: "2 Years",
    has3D: true,
    modelType: "laptop"
  },
  {
    id: 5,
    name: "MacBook Pro M3 Max",
    category: "Laptops",
    price: 249000,
    discount: 8,
    stock: 15,
    rating: 4.9,
    reviews: 512,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"
    ],
    description: "Professional laptop with Apple M3 Max chip, 18-core CPU, 40-core GPU, 36GB unified memory. Perfect for creative professionals.",
    specs: {
      processor: "Apple M3 Max",
      graphics: "40-core GPU",
      memory: "36GB Unified Memory",
      storage: "1TB SSD",
      display: "16.2\" Liquid Retina XDR",
      battery: "Up to 22 hours"
    },
    warranty: "1 Year",
    has3D: true,
    modelType: "laptop"
  },
  {
    id: 6,
    name: "ASUS ROG Strix G16",
    category: "Laptops",
    price: 125000,
    discount: 12,
    stock: 20,
    rating: 4.7,
    reviews: 289,
    images: [
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800",
      "https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800"
    ],
    description: "Gaming laptop with RTX 4060, Intel i9-13980HX, 32GB RAM, 1TB SSD. RGB keyboard and high refresh rate display.",
    specs: {
      processor: "Intel Core i9-13980HX",
      graphics: "NVIDIA RTX 4060",
      memory: "32GB DDR5",
      storage: "1TB NVMe SSD",
      display: "16\" QHD 165Hz",
      battery: "90Wh"
    },
    warranty: "2 Years",
    has3D: true,
    modelType: "laptop"
  },
  {
    id: 7,
    name: "HP Pavilion Plus 14",
    category: "Laptops",
    price: 75000,
    discount: 10,
    stock: 35,
    rating: 4.6,
    reviews: 198,
    images: [
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800"
    ],
    description: "Sleek ultrabook with Intel i7-1355U, 16GB RAM, 512GB SSD. Lightweight design perfect for students and professionals.",
    specs: {
      processor: "Intel Core i7-1355U",
      graphics: "Intel Iris Xe",
      memory: "16GB LPDDR5",
      storage: "512GB NVMe SSD",
      display: "14\" OLED 2.8K",
      battery: "68Wh"
    },
    warranty: "1 Year",
    has3D: true,
    modelType: "laptop"
  },
  
  // PC Components
  {
    id: 2,
    name: "RTX 4090 Graphics Card",
    category: "PC Components",
    price: 165000,
    discount: 10,
    stock: 12,
    rating: 4.9,
    reviews: 189,
    images: [
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800"
    ],
    description: "Ultimate gaming graphics card with 24GB GDDR6X memory. Delivers exceptional 4K gaming performance and ray tracing capabilities.",
    specs: {
      memory: "24GB GDDR6X",
      memoryBus: "384-bit",
      boostClock: "2520 MHz",
      powerConsumption: "450W",
      interface: "PCIe 4.0 x16",
      outputs: "3x DisplayPort, 1x HDMI"
    },
    warranty: "3 Years",
    has3D: true,
    modelType: "gpu"
  },
  {
    id: 8,
    name: "RTX 4070 Super",
    category: "PC Components",
    price: 65000,
    discount: 8,
    stock: 28,
    rating: 4.8,
    reviews: 342,
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800"
    ],
    description: "High-performance GPU with 12GB GDDR6X. Excellent for 1440p gaming and content creation. DLSS 3.5 support.",
    specs: {
      memory: "12GB GDDR6X",
      memoryBus: "192-bit",
      boostClock: "2475 MHz",
      powerConsumption: "220W",
      interface: "PCIe 4.0 x16",
      outputs: "3x DisplayPort, 1x HDMI"
    },
    warranty: "3 Years",
    has3D: true,
    modelType: "gpu"
  },
  {
    id: 9,
    name: "AMD Ryzen 9 7950X",
    category: "PC Components",
    price: 55000,
    discount: 5,
    stock: 45,
    rating: 4.9,
    reviews: 567,
    images: [
      "https://images.unsplash.com/photo-1587831990711-23caac144381?w=800",
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800"
    ],
    description: "16-core, 32-thread processor with 5.7GHz boost clock. Perfect for gaming, streaming, and professional workloads.",
    specs: {
      cores: "16 Cores",
      threads: "32 Threads",
      baseClock: "4.5 GHz",
      boostClock: "5.7 GHz",
      cache: "80MB Total Cache",
      socket: "AM5"
    },
    warranty: "3 Years",
    has3D: false,
    modelType: "gpu"
  },
  {
    id: 10,
    name: "Intel Core i9-14900K",
    category: "PC Components",
    price: 58000,
    discount: 7,
    stock: 38,
    rating: 4.8,
    reviews: 421,
    images: [
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800",
      "https://images.unsplash.com/photo-1587831990711-23caac144381?w=800"
    ],
    description: "24-core processor with 8 P-cores and 16 E-cores. Up to 6.0GHz boost. Unlocked for overclocking.",
    specs: {
      cores: "24 Cores (8P+16E)",
      threads: "32 Threads",
      baseClock: "3.2 GHz",
      boostClock: "6.0 GHz",
      cache: "36MB L3 Cache",
      socket: "LGA 1700"
    },
    warranty: "3 Years",
    has3D: false,
    modelType: "gpu"
  },
  {
    id: 11,
    name: "Corsair Vengeance DDR5 32GB",
    category: "PC Components",
    price: 12000,
    discount: 15,
    stock: 60,
    rating: 4.7,
    reviews: 234,
    images: [
      "https://images.unsplash.com/photo-1587831990711-23caac144381?w=800",
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800"
    ],
    description: "High-speed DDR5 RAM with RGB lighting. 6000MHz speed, optimized for AMD and Intel platforms.",
    specs: {
      capacity: "32GB (2x16GB)",
      speed: "6000MHz",
      latency: "CL36",
      voltage: "1.35V",
      formFactor: "DIMM",
      lighting: "RGB"
    },
    warranty: "Lifetime",
    has3D: false,
    modelType: "gpu"
  },
  
  // Computers
  {
    id: 4,
    name: "Gaming Desktop PC",
    category: "Computers",
    price: 185000,
    discount: 12,
    stock: 8,
    rating: 4.8,
    reviews: 267,
    images: [
      "https://images.unsplash.com/photo-1587831990711-23caac144381?w=800",
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800"
    ],
    description: "Powerful gaming desktop with liquid cooling, RGB lighting, and top-tier components. Ready for 4K gaming and content creation.",
    specs: {
      processor: "AMD Ryzen 9 7900X",
      graphics: "NVIDIA RTX 4080",
      memory: "32GB DDR5",
      storage: "2TB NVMe SSD",
      cooling: "AIO Liquid Cooler",
      psu: "850W 80+ Gold"
    },
    warranty: "3 Years",
    has3D: true,
    modelType: "desktop"
  },
  {
    id: 12,
    name: "Workstation Pro",
    category: "Computers",
    price: 220000,
    discount: 10,
    stock: 5,
    rating: 4.9,
    reviews: 89,
    images: [
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800",
      "https://images.unsplash.com/photo-1587831990711-23caac144381?w=800"
    ],
    description: "Professional workstation with dual GPU support, ECC memory, and enterprise-grade components. Built for 3D rendering and CAD.",
    specs: {
      processor: "Intel Xeon W7-2495X",
      graphics: "NVIDIA RTX A6000",
      memory: "64GB ECC DDR5",
      storage: "4TB NVMe SSD",
      cooling: "Custom Water Loop",
      psu: "1200W 80+ Platinum"
    },
    warranty: "5 Years",
    has3D: true,
    modelType: "desktop"
  },
  {
    id: 13,
    name: "Budget Gaming PC",
    category: "Computers",
    price: 65000,
    discount: 18,
    stock: 22,
    rating: 4.5,
    reviews: 156,
    images: [
      "https://images.unsplash.com/photo-1587831990711-23caac144381?w=800",
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800"
    ],
    description: "Affordable gaming PC with RTX 4060, perfect for 1080p gaming. Great value for entry-level gamers.",
    specs: {
      processor: "AMD Ryzen 5 7600",
      graphics: "NVIDIA RTX 4060",
      memory: "16GB DDR5",
      storage: "512GB NVMe SSD",
      cooling: "Air Cooler",
      psu: "650W 80+ Bronze"
    },
    warranty: "2 Years",
    has3D: true,
    modelType: "desktop"
  },
  {
    id: 14,
    name: "Mini ITX Compact PC",
    category: "Computers",
    price: 95000,
    discount: 8,
    stock: 12,
    rating: 4.6,
    reviews: 98,
    images: [
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800",
      "https://images.unsplash.com/photo-1587831990711-23caac144381?w=800"
    ],
    description: "Compact Mini ITX build with powerful components. Perfect for small spaces without compromising performance.",
    specs: {
      processor: "Intel Core i7-13700K",
      graphics: "NVIDIA RTX 4070",
      memory: "32GB DDR5",
      storage: "1TB NVMe SSD",
      cooling: "AIO 240mm",
      psu: "750W SFX 80+ Gold"
    },
    warranty: "2 Years",
    has3D: true,
    modelType: "desktop"
  },
  
  // CCTV
  {
    id: 3,
    name: "4K IP Security Camera",
    category: "CCTV",
    price: 25000,
    discount: 20,
    stock: 50,
    rating: 4.7,
    reviews: 456,
    images: [
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800"
    ],
    description: "Advanced 4K IP security camera with night vision, motion detection, and cloud storage. Weatherproof design for indoor and outdoor use.",
    specs: {
      resolution: "4K Ultra HD (3840x2160)",
      nightVision: "Up to 30m",
      fieldOfView: "110°",
      storage: "Cloud + Local SD Card",
      connectivity: "Wi-Fi + Ethernet",
      weatherproof: "IP66"
    },
    warranty: "2 Years",
    has3D: true,
    modelType: "camera"
  },
  {
    id: 15,
    name: "360° Panoramic Camera",
    category: "CCTV",
    price: 18000,
    discount: 15,
    stock: 35,
    rating: 4.6,
    reviews: 278,
    images: [
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800",
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800"
    ],
    description: "360-degree panoramic security camera with fisheye lens. Covers entire room with single camera. AI-powered motion tracking.",
    specs: {
      resolution: "5MP (2560x1920)",
      nightVision: "Up to 20m",
      fieldOfView: "360°",
      storage: "Cloud + Local SD Card",
      connectivity: "Wi-Fi + Ethernet",
      features: "AI Motion Tracking, Two-Way Audio"
    },
    warranty: "2 Years",
    has3D: true,
    modelType: "camera"
  },
  {
    id: 16,
    name: "PTZ Dome Camera",
    category: "CCTV",
    price: 35000,
    discount: 12,
    stock: 18,
    rating: 4.8,
    reviews: 189,
    images: [
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800"
    ],
    description: "Professional PTZ (Pan-Tilt-Zoom) camera with 10x optical zoom. Remote control via app. Perfect for large area surveillance.",
    specs: {
      resolution: "4MP (2688x1520)",
      nightVision: "Up to 50m",
      fieldOfView: "360° Pan, 90° Tilt",
      zoom: "10x Optical Zoom",
      storage: "Cloud + NVR",
      connectivity: "Ethernet PoE"
    },
    warranty: "3 Years",
    has3D: true,
    modelType: "camera"
  },
  {
    id: 17,
    name: "Wireless Battery Camera",
    category: "CCTV",
    price: 12000,
    discount: 25,
    stock: 42,
    rating: 4.5,
    reviews: 312,
    images: [
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800",
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800"
    ],
    description: "Wireless battery-powered security camera. Easy installation, no wiring required. 6-month battery life. Solar panel compatible.",
    specs: {
      resolution: "2MP (1920x1080)",
      nightVision: "Up to 15m",
      fieldOfView: "120°",
      battery: "6 Months Life",
      storage: "Cloud Subscription",
      connectivity: "Wi-Fi"
    },
    warranty: "1 Year",
    has3D: true,
    modelType: "camera"
  },
  {
    id: 18,
    name: "8-Channel NVR System",
    category: "CCTV",
    price: 45000,
    discount: 10,
    stock: 25,
    rating: 4.7,
    reviews: 145,
    images: [
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800"
    ],
    description: "Complete 8-channel NVR system with 4 cameras included. 2TB HDD pre-installed. Remote viewing via mobile app.",
    specs: {
      channels: "8 Channels",
      cameras: "4x 4MP Cameras Included",
      storage: "2TB HDD (Pre-installed)",
      resolution: "Up to 4K per Channel",
      connectivity: "Ethernet, Wi-Fi",
      features: "Mobile App, Motion Detection, Email Alerts"
    },
    warranty: "2 Years",
    has3D: false,
    modelType: "camera"
  }
];

export const getProductById = (id) => {
  return sampleProducts.find(product => product.id === parseInt(id));
};
