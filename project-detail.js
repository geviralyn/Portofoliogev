// Project data
const projectsData = {
    1: {
        title: "E-Commerce Platform",
        subtitle: "Modern Online Shopping Experience",
        tags: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
        mainImage: "https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=600&fit=crop",
        overview: "Sebuah platform e-commerce lengkap yang dibangun dengan teknologi modern. Platform ini menyediakan pengalaman belanja online yang seamless dengan fitur-fitur seperti katalog produk, keranjang belanja, sistem pembayaran terintegrasi, dan dashboard admin yang powerful untuk mengelola produk, pesanan, dan pelanggan.",
        role: "Full Stack Developer",
        duration: "6 Bulan",
        platform: "Web Application",
        features: [
            "User authentication dan authorization dengan JWT",
            "Product catalog dengan filter dan pencarian advanced",
            "Shopping cart dengan real-time update",
            "Integrasi payment gateway (Stripe)",
            "Order tracking dan history",
            "Admin dashboard untuk product management",
            "Real-time notifications",
            "Responsive design untuk semua device"
        ],
        techStack: [
            "React.js", "Node.js", "Express.js", "MongoDB", 
            "Redux", "Stripe API", "JWT", "Socket.io", 
            "Tailwind CSS", "AWS S3"
        ],
        challenges: "Tantangan terbesar dalam project ini adalah mengimplementasikan sistem pembayaran yang secure dan reliable. Selain itu, optimasi performa untuk handling large product catalog dan concurrent users juga menjadi fokus utama. Solusinya adalah menggunakan caching strategy dengan Redis, lazy loading untuk images, dan implementasi proper indexing di MongoDB.",
        screenshots: [
            "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop",
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
            "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop"
        ],
        liveLink: "https://example.com/demo",
        githubLink: "https://github.com/yourusername/project"
    },
    2: {
        title: "Analytics Dashboard",
        subtitle: "Real-time Data Visualization Platform",
        tags: ["Vue.js", "Laravel", "MySQL", "Chart.js", "WebSocket"],
        mainImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop",
        overview: "Dashboard analytics yang powerful untuk memvisualisasikan data bisnis secara real-time. Platform ini memungkinkan user untuk memonitor KPI, membuat custom reports, dan mendapatkan insights dari data mereka dengan visualisasi yang interaktif dan mudah dipahami.",
        role: "Frontend Lead Developer",
        duration: "4 Bulan",
        platform: "Web Application",
        features: [
            "Real-time data updates dengan WebSocket",
            "Interactive charts dan graphs (Line, Bar, Pie, Area)",
            "Custom dashboard builder dengan drag & drop",
            "Export reports ke PDF dan Excel",
            "Multi-user dengan role-based access",
            "Date range filtering dan comparison",
            "API integration dengan berbagai data sources",
            "Dark mode support"
        ],
        techStack: [
            "Vue.js 3", "Laravel 9", "MySQL", "Chart.js", 
            "WebSocket", "Redis", "Docker", "Nginx", 
            "Vuex", "Laravel Echo"
        ],
        challenges: "Menampilkan large dataset secara real-time tanpa mempengaruhi performa adalah challenge utama. Solusinya menggunakan data aggregation di backend, pagination, dan virtual scrolling. Untuk real-time updates, implementasi WebSocket dengan Laravel Echo dan Redis pub/sub pattern sangat membantu dalam mengurangi load ke database.",
        screenshots: [
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
            "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=600&h=400&fit=crop"
        ],
        liveLink: "https://example.com/demo",
        githubLink: "https://github.com/yourusername/project"
    },
    3: {
        title: "Mobile Banking App",
        subtitle: "Secure & User-Friendly Banking Solution",
        tags: ["React Native", "Firebase", "Redux", "Node.js", "Encryption"],
        mainImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&h=600&fit=crop",
        overview: "Aplikasi mobile banking yang aman dan mudah digunakan, dirancang untuk memberikan pengalaman perbankan digital yang seamless. Aplikasi ini dilengkapi dengan berbagai fitur banking seperti transfer, pembayaran tagihan, investasi, dan lebih banyak lagi dengan keamanan tingkat enterprise.",
        role: "Mobile Developer",
        duration: "8 Bulan",
        platform: "iOS & Android",
        features: [
            "Biometric authentication (Face ID / Fingerprint)",
            "Real-time balance dan transaction updates",
            "Transfer antar bank dengan QRIS",
            "Bill payments dan top-up",
            "Investment portfolio tracking",
            "Push notifications untuk transactions",
            "Offline mode untuk view history",
            "Multi-language support"
        ],
        techStack: [
            "React Native", "Redux Toolkit", "Firebase", 
            "Node.js", "Express", "PostgreSQL", "JWT", 
            "Encryption (AES-256)", "Biometric API", "QRIS SDK"
        ],
        challenges: "Security adalah prioritas utama dalam project ini. Implementasi end-to-end encryption untuk semua transaksi, secure storage untuk sensitive data, dan compliance dengan regulasi perbankan menjadi challenge. Solusinya menggunakan industry-standard encryption, secure keychain storage, certificate pinning, dan regular security audits.",
        screenshots: [
            "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
            "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&h=400&fit=crop",
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
        ],
        liveLink: "https://example.com/demo",
        githubLink: "https://github.com/yourusername/project"
    },
    4: {
        title: "AI Chatbot",
        subtitle: "Intelligent Customer Service Assistant",
        tags: ["Python", "TensorFlow", "Flask", "NLP", "MongoDB"],
        mainImage: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=1200&h=600&fit=crop",
        overview: "Chatbot berbasis AI yang cerdas untuk customer service automation. Menggunakan natural language processing untuk memahami pertanyaan customer dan memberikan response yang akurat. Bot ini dapat belajar dari interaksi sebelumnya dan terus meningkatkan akurasinya seiring waktu.",
        role: "AI/ML Engineer",
        duration: "5 Bulan",
        platform: "Web & API",
        features: [
            "Natural Language Understanding (NLU)",
            "Multi-language support",
            "Context-aware conversations",
            "Sentiment analysis",
            "Auto-learning dari feedback",
            "Integration dengan CRM systems",
            "Analytics dashboard untuk performance",
            "Fallback ke human agent"
        ],
        techStack: [
            "Python", "TensorFlow", "NLTK", "spaCy", 
            "Flask", "MongoDB", "Redis", "Docker", 
            "Dialogflow", "REST API"
        ],
        challenges: "Membuat bot yang dapat memahami context dan intent dengan akurat dalam bahasa Indonesia adalah challenge utama. Training data yang limited juga menjadi kendala. Solusinya menggunakan transfer learning dari pre-trained models, augmentasi data, dan continuous learning dari real conversations dengan feedback loop.",
        screenshots: [
            "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop",
            "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop",
            "https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=600&h=400&fit=crop"
        ],
        liveLink: "https://example.com/demo",
        githubLink: "https://github.com/yourusername/project"
    },
    5: {
        title: "Gaming Platform",
        subtitle: "Multiplayer Gaming Experience",
        tags: ["WebSocket", "Three.js", "Express", "Redis", "Canvas"],
        mainImage: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&h=600&fit=crop",
        overview: "Platform gaming multiplayer berbasis web dengan real-time communication. Player dapat berkompetisi dengan pemain lain secara real-time, melihat leaderboard, dan tracking progress mereka. Dibangun dengan teknologi web modern untuk performa optimal.",
        role: "Game Developer",
        duration: "7 Bulan",
        platform: "Web Browser",
        features: [
            "Real-time multiplayer gameplay",
            "Global leaderboard system",
            "Player matchmaking",
            "In-game chat system",
            "Achievement dan badges",
            "Player statistics tracking",
            "Spectator mode",
            "Cross-browser compatibility"
        ],
        techStack: [
            "Three.js", "WebSocket", "Node.js", "Express", 
            "Redis", "MongoDB", "Canvas API", "WebGL", 
            "Socket.io", "Docker"
        ],
        challenges: "Synchronizing game state antar multiple players dengan minimal latency adalah challenge terbesar. Network optimization dan handling disconnection juga critical. Solusinya menggunakan client-side prediction, server reconciliation, dan lag compensation techniques. Redis digunakan untuk caching game state dan session management.",
        screenshots: [
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop",
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop",
            "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&h=400&fit=crop"
        ],
        liveLink: "https://example.com/demo",
        githubLink: "https://github.com/yourusername/project"
    },
    6: {
        title: "Healthcare System",
        subtitle: "Integrated Hospital Management Solution",
        tags: ["Angular", "Spring Boot", "PostgreSQL", "Docker", "Microservices"],
        mainImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=600&fit=crop",
        overview: "Sistem manajemen kesehatan terintegrasi untuk rumah sakit dan klinik. Mencakup manajemen pasien, appointment scheduling, medical records, billing, inventory, dan reporting. Dibangun dengan arsitektur microservices untuk scalability dan maintainability.",
        role: "Backend Architect",
        duration: "10 Bulan",
        platform: "Web Application",
        features: [
            "Patient registration dan medical records",
            "Appointment scheduling system",
            "Electronic Health Records (EHR)",
            "Prescription management",
            "Billing dan insurance claims",
            "Inventory management untuk pharmacy",
            "Lab results integration",
            "Reporting dan analytics"
        ],
        techStack: [
            "Angular", "Spring Boot", "PostgreSQL", "Docker", 
            "Kubernetes", "RabbitMQ", "Redis", "Elasticsearch", 
            "JWT", "Microservices Architecture"
        ],
        challenges: "Data security dan compliance dengan healthcare regulations (seperti HIPAA) adalah prioritas utama. Handling large medical records dan ensuring high availability juga critical. Solusinya menggunakan encryption at rest dan in transit, audit logging, backup strategies, dan high availability setup dengan load balancing dan failover mechanisms.",
        screenshots: [
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
            "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
            "https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=600&h=400&fit=crop"
        ],
        liveLink: "https://example.com/demo",
        githubLink: "https://github.com/yourusername/project"
    }
};

// Get project ID from URL
const urlParams = new URLSearchParams(window.location.search);
const projectId = urlParams.get('id');

// Load project data
if (projectId && projectsData[projectId]) {
    const project = projectsData[projectId];
    
    // Set title and meta
    document.title = `${project.title} - Portfolio`;
    document.getElementById('projectTitle').textContent = project.title;
    document.getElementById('projectSubtitle').textContent = project.subtitle;
    
    // Set tags
    const tagsContainer = document.getElementById('projectTags');
    project.tags.forEach(tag => {
        const tagEl = document.createElement('span');
        tagEl.className = 'tag';
        tagEl.textContent = tag;
        tagsContainer.appendChild(tagEl);
    });
    
    // Set main image
    document.getElementById('mainImage').src = project.mainImage;
    document.getElementById('mainImage').alt = project.title;
    
    // Set overview
    document.getElementById('projectOverview').textContent = project.overview;
    
    // Set info cards
    document.getElementById('projectRole').textContent = project.role;
    document.getElementById('projectDuration').textContent = project.duration;
    document.getElementById('projectPlatform').textContent = project.platform;
    
    // Set features
    const featuresList = document.getElementById('projectFeatures');
    project.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });
    
    // Set tech stack
    const techStackContainer = document.getElementById('techStack');
    project.techStack.forEach(tech => {
        const techEl = document.createElement('span');
        techEl.className = 'tech-item';
        techEl.textContent = tech;
        techStackContainer.appendChild(techEl);
    });
    
    // Set challenges
    document.getElementById('projectChallenges').textContent = project.challenges;
    
    // Set screenshots gallery
    const gallery = document.getElementById('screenshotsGallery');
    project.screenshots.forEach(screenshot => {
        const div = document.createElement('div');
        div.className = 'screenshot-item';
        const img = document.createElement('img');
        img.src = screenshot;
        img.alt = `${project.title} screenshot`;
        div.appendChild(img);
        gallery.appendChild(div);
    });
    
    // Set links
    document.getElementById('liveLink').href = project.liveLink;
    document.getElementById('githubLink').href = project.githubLink;
    
} else {
    // If project not found, redirect to home
    window.location.href = 'index.html#projects';
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
});