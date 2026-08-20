/**
 * Central Profile & Portfolio Configuration
 * Easily update social links, profile info, services, and project items.
 */

const profile = {
    name: "Ajay Bhojani",
    avatar: "assets/logos/profile_pic.png",
    siteTitle: "Ajay Bhojani - Game Developement and services",
    heroTitle: "Senior Unity3D Game Developer",
    heroSubtitle: "Indie Game Developer • Freelancer • Game Publisher",
    heroDescription: "10+ years of experience building, publishing and optimizing mobile, multiplayer and cross-platform games.",
    
    // Official Contact & Professional Links
    linkedinUrl: "https://www.linkedin.com/in/ajay-bhojani-20652a74",
    githubUrl: "https://github.com/YOUR-USERNAME/",
    email: "bhojaniajay@gmail.com",
    phone: "+91-9898 28 8451",
    location: "Ahmedabad, Gujarat, India",
    unityUrl: "https://unity.com/",

    googlePlayUrl: "https://play.google.com/store/apps/developer?id=Ajay+Bhojani",
    youtubeUrl: "",
    portfolioUrl: "",

    // Professional Summary & Experience details
    experienceYears: "10+",
    projectCount: "50+",
    summary: "Senior Unity3D Game Developer with 10+ years of experience across 2D, 3D, AR/VR, and multiplayer game development. Proven track record leading dev teams, architecting multiplayer networking systems with Photon Fusion/PUN, and releasing indie games on the Google Play Store."
};

/**
 * AI & Creative Tooling System Definitions
 * Official links and documentation sources
 */
const aiToolsConfig = {
    "Google Antigravity": {
        name: "Google Antigravity",
        category: "AI Agentic Development",
        desc: "Agentic development, AI-assisted coding, prototyping, debugging, and advanced dev workflows.",
        url: "https://developers.googleblog.com/build-with-google-antigravity-our-new-agentic-development-platform/",
        icon: "fa-robot"
    },
    "Claude": {
        name: "Claude",
        category: "AI Coding Assistant",
        desc: "C#/Unity coding, debugging, refactoring, architecture discussions, and technical problem solving.",
        url: "https://www.anthropic.com/",
        icon: "fa-brain"
    },
    "Google AI / Gemini": {
        name: "Google AI / Gemini",
        category: "AI Research & Prototyping",
        desc: "Development assistance, research, rapid prototyping, code generation, and content workflows.",
        url: "https://ai.google/",
        icon: "fa-sparkles"
    },
    "Unity MCP": {
        name: "Unity MCP",
        category: "Unity AI Context",
        desc: "AI + Unity workflows, project/scene context binding, and AI-assisted Unity development.",
        url: "https://unity.com/blog/mcp-servers-game-development",
        icon: "fa-server"
    },
    "Stitch": {
        name: "Stitch",
        category: "AI UI Exploration",
        desc: "AI-assisted UI exploration and rapid interactive UI prototyping.",
        url: "https://stitch.withgoogle.com/",
        icon: "fa-layer-group"
    },
    "Figma": {
        name: "Figma",
        category: "UI/UX & Design",
        desc: "UI/UX design, interactive prototyping, and AI-assisted layout design workflows.",
        url: "https://www.figma.com/",
        icon: "fa-figma"
    },
    "Spine": {
        name: "Spine 2D",
        category: "2D Art & Animation",
        desc: "2D skeletal animation, character rigging, animation state machine setup, and Unity integration.",
        url: "https://en.esotericsoftware.com/",
        icon: "fa-running"
    }
};

const aiWorkflowSteps = [
    { step: "01", title: "Idea", desc: "Game concept & mechanic definitions" },
    { step: "02", title: "AI Planning", desc: "Architecture design & technical breakdown" },
    { step: "03", title: "Prototype", desc: "Rapid core gameplay loop validation" },
    { step: "04", title: "Unity 3D", desc: "Engine integration & scene setup" },
    { step: "05", title: "AI Coding/Debugging", desc: "Accelerated C# refactoring & bug fixing" },
    { step: "06", title: "Testing", desc: "Performance profiling & QA iteration" },
    { step: "07", title: "Optimization", desc: "GC minimization, URP & Addressables" },
    { step: "08", title: "Publishing", desc: "Play Console & App Store deployment" }
];

const services = [
    { title: "Unity Game Development", icon: "fa-gamepad", logo: "assets/logos/unity_logo.png", desc: "Full-cycle 2D & 3D game architecture, gameplay mechanics, and system design." },
    { title: "Augmented Reality (AR) Dev", icon: "fa-vr-cardboard", logo: "assets/logos/ar_logo.png", desc: "AR Foundation, marker/surface tracking, interactive 3D overlays, and mobile AR camera physics." },
    { title: "Mobile Game Development", icon: "fa-mobile-alt", logo: "assets/logos/joystick.png", desc: "Native iOS & Android games optimized for battery, high FPS, and memory management." },
    { title: "Multiplayer Development (Photon Fusion & Socket.io)", icon: "fa-users", logo: "assets/logos/playing_card.png", desc: "Real-time client-server networking, state synchronization, matchmaking, and reconnection handling using Photon Fusion, PUN2, and Socket.io." },
    { title: "Game Prototyping", icon: "fa-rocket", logo: "assets/logos/arrow_puzzle.png", desc: "Rapid concept iteration, core loop validation, and interactive prototype delivery." },
    { title: "Game Optimization", icon: "fa-tachometer-alt", desc: "Addressables, Object Pooling, URP shaders, draw call reduction, and memory profiling." },
    { title: "Android / iOS Development", icon: "fa-mobile-alt", logo: "assets/logos/android_logo.png", desc: "Cross-platform target builds, native plugin integration, Xcode, and Play Console." },
    { title: "Game UI Implementation", icon: "fa-desktop", desc: "Responsive UGUI & UI Toolkit integration with smooth canvas animations and micro-interactions." },
    { title: "AdMob Integration", icon: "fa-ad", desc: "Banner, interstitial, and rewarded video ads integration for maximal eCPM." },
    { title: "Firebase Integration", icon: "fa-fire", desc: "Authentication, Remote Config, Analytics, Realtime Database, and Push Notifications." },
    { title: "IAP Integration", icon: "fa-shopping-cart", desc: "In-App Purchase setup, store catalog synchronization, and secure receipt verification." },
    { title: "Existing Game Fixes", icon: "fa-wrench", desc: "Debugging legacy C# codebases, resolving memory leaks, fixing crash logs, and updates." },
    { title: "Performance Optimization", icon: "fa-chart-line", desc: "Frame rate boosting, draw-call minimization, garbage collection reduction, and asset bundling." },
    { title: "Game Publishing Support", icon: "fa-globe", logo: "assets/logos/publishing_logo.png", desc: "App Store Connect & Google Play Console store listings, metadata configuration, and compliance." },
    { title: "Technical Consultation", icon: "fa-comments", logo: "assets/logos/freelancing_logo.png", desc: "Architecture reviews, tech stack selection, multiplayer networking advice, and mentoring." }
];

const lifecycleSteps = [
    { number: "01", stage: "Idea & Concept", desc: "Game mechanics definition, core gameplay loop, target demographic research, and design documentation." },
    { number: "02", stage: "Development", desc: "Clean C# architecture in Unity 3D, modular systems, UI implementation, and sound/VFX integration." },
    { number: "03", stage: "Testing & Polish", desc: "Bug squashing, frame rate optimization, memory profiling, and beta playtesting feedback." },
    { number: "04", stage: "Monetization", desc: "Strategic AdMob rewarded ads, IAP storefront setup, and economy balancing." },
    { number: "05", stage: "Publishing", desc: "App Store Connect & Google Play Console setup, ASO metadata, screenshot design, and compliance." },
    { number: "06", stage: "Marketing", desc: "Store listing optimization, promo trailers, gameplay video showcases, and community outreach." },
    { number: "07", stage: "Growth & LiveOps", desc: "Analytics tracking (Firebase/Unity Analytics), Remote Config balance updates, and content events." }
];

/**
 * Projects Data Structure
 * Supports: projectUrl, googlePlayUrl, appStoreUrl, youtubeUrl, githubUrl, logoIcon, aiToolsUsed
 */
const projects = [
    {
        id: "candy-loader",
        title: "Candy Loader : Puzzle Adventure",
        category: ["Indie Games", "Mobile Games", "Published Games"],
        status: "Published",
        isIndie: true,
        role: "Indie Game Developer & Publisher",
        platform: ["Android"],
        genre: "Physics Puzzle",
        description: "Load candies, balance candy carts, and solve exciting physics puzzles in the sweetest casual game adventure!",
        image: "assets/images/candy_loader_cover.png",
        logoIcon: "assets/logos/candy_cart.png",
        technologies: ["Unity 3D", "C#", "2D Physics", "AdMob", "Unity UI", "Google Play Services"],
        aiToolsUsed: ["Google Antigravity", "Claude", "Figma"],
        contribution: [
            "End-to-end game concept development and level design",
            "Custom 2D physics puzzle mechanics and cart balance system",
            "UI/UX implementation and animated menus",
            "AdMob rewarded & interstitial ad integration",
            "Google Play Store publishing, ASO, and store assets"
        ],
        screenshots: ["assets/images/candy_loader_1.png", "assets/images/candy_loader_2.png", "assets/images/candy_loader_3.png", "assets/images/candy_loader_4.png"],
        videoUrl: "",
        
        projectUrl: "",
        googlePlayUrl: "https://play.google.com/store/search?q=candy%20loader&c=apps&hl",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "arrow-quest",
        title: "Arrow Puzzle Game Quest",
        category: ["Indie Games", "Mobile Games", "Published Games"],
        status: "Published",
        isIndie: true,
        role: "Indie Game Developer & Publisher",
        platform: ["Android"],
        genre: "Logic Puzzle",
        description: "Solve unique logic puzzles and sharpen your thinking with hundreds of satisfying arrow-direction levels.",
        image: "assets/images/arrow_quest_cover.png",
        logoIcon: "assets/logos/arrow_puzzle.png",
        technologies: ["Unity 3D", "C#", "ScriptableObjects", "AdMob", "UGUI"],
        aiToolsUsed: ["Google Antigravity", "Google AI / Gemini", "Stitch"],
        contribution: [
            "Core gameplay logic programming & arrow mechanics",
            "Procedural level configuration system using ScriptableObjects",
            "Smooth UI animations and transition effects",
            "Independent Play Store publishing and ASO optimization"
        ],
        screenshots: ["assets/images/arrow_quest_1.png", "assets/images/arrow_quest_2.png", "assets/images/arrow_quest_3.png"],
        videoUrl: "https://youtu.be/3bKBozkd6R0?si=osRd5Ljl9G2kDWfO",

        projectUrl: "",
        googlePlayUrl: "https://play.google.com/store/apps/details?id=com.rudrabitsgames.arrowquest&hl",
        appStoreUrl: "",
        youtubeUrl: "https://youtu.be/3bKBozkd6R0?si=osRd5Ljl9G2kDWfO",
        githubUrl: ""
    },
    {
        id: "animal-fun",
        title: "Animal Fun : Kids Learning Game",
        category: ["Indie Games", "Mobile Games", "Published Games"],
        status: "Published",
        isIndie: true,
        role: "Indie Game Developer & Publisher",
        platform: ["Android"],
        genre: "Educational Kids Game",
        description: "Game designed to spark child curiosity and introduce them to the incredible diversity of wildlife – both farm friends and wild wonders!",
        image: "assets/images/animal_fun_cover.png",
        logoIcon: "assets/logos/joystick.png",
        technologies: ["Unity 3D", "C#", "UI Toolkit", "AdMob", "Audio Engine"],
        aiToolsUsed: ["Spine", "Figma", "Claude"],
        contribution: [
            "Complete educational gameplay systems and interactive animal touch mechanics",
            "Fun sound effects, audio voiceovers, and vibrant level art integration",
            "Self-published on Google Play Console with child safety compliance"
        ],
        screenshots: ["assets/images/animal_fun_1.png", "assets/images/animal_fun_2.png", "assets/images/animal_fun_3.png", "assets/images/animal_fun_4.png"],
        videoUrl: "",

        projectUrl: "",
        googlePlayUrl: "https://play.google.com/store/apps/details?id=com.lonewolf.Animals&hl",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "yangabid-wof",
        title: "Yangabid WOF : Gamified Bidding Platform",
        category: ["Client Projects", "Mobile Games", "Published Games"],
        status: "Client Project",
        isIndie: false,
        role: "Senior Unity Developer",
        platform: ["Android", "iOS"],
        genre: "Gamified Bidding & Casual Gaming",
        clientName: "Yangabid Tech",
        description: "Yangabid WOF is a fun and competitive gamified bidding platform where players use points earned from spinning a wheel to bid on real-life rewards - including cash, gadgets, fashion items, and more. For just ₦400/day, players unlock full access to the marketplace and can participate in multiple bidding sessions throughout the day.",
        image: "assets/images/yangabid_cover.png",
        logoIcon: "assets/logos/joystick.png",
        technologies: ["Unity 3D", "C#", "Spin Wheel Engine", "Live Bidding & Leaderboard Sync", "Wallet & Payout API", "UGUI"],
        aiToolsUsed: ["Google Antigravity", "Claude", "Figma"],
        contribution: [
            "Engineered interactive Wheel of Fortune point generation & random reward mechanics",
            "Built live bidding session systems with real-time transparent point tracking and fair play rankings",
            "Integrated daily access subscription model (₦400/day) and secure wallet/bank payout synchronization",
            "Designed intuitive user interface for marketplace browsing, live auctions, and prize claim workflows"
        ],
        screenshots: [
            "assets/images/yangabid_2.png",
            "assets/images/yangabid_3.png",
            "assets/images/yangabid_4.png"
        ],
        videoUrl: "",

        projectUrl: "",
        googlePlayUrl: "https://play.google.com/store/apps/details?id=com.yangabid.app&hl=en",
        appStoreUrl: "https://apps.apple.com/gh/app/yangabid-wof/id6754626019",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "spike-cards",
        title: "Spike Cards Game",
        category: ["Client Projects", "Multiplayer", "Mobile Games", "Published Games"],
        status: "Published",
        isIndie: false,
        role: "Senior Unity Developer",
        platform: ["Android", "iOS"],
        genre: "Multiplayer Card Game",
        clientName: "Hyperlink Infosystem",
        description: "Real player card games app featuring Teen Patti, Rummy, MindiCoat, and Satte PeSatta playable in both offline and online modes.",
        image: "assets/images/spike_cards_cover.png",
        logoIcon: "assets/logos/playing_card.png",
        technologies: ["Unity 3D", "C#", "Photon Engine", "State Sync", "Reconnection System", "iOS/Android"],
        aiToolsUsed: ["Unity MCP", "Claude"],
        contribution: [
            "Architected client-server networking using Photon for real-time card games",
            "Implemented state synchronization and robust reconnection handling for unstable mobile connections",
            "Built tournament systems and friend-sharing gameplay modes",
            "Optimized memory footprint and UI layout across iOS & Android devices"
        ],
        screenshots: ["assets/images/spike_cards_1.png", "assets/images/spike_cards_2.png", "assets/images/spike_cards_3.png"],
        videoUrl: "",

        projectUrl: "",
        googlePlayUrl: "https://play.google.com/store/apps/details?id=com.Development.SpikeCards&hl",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "sneaker-legend",
        title: "Sneaker Legend",
        category: ["Freelance", "Mobile Games", "Published Games"],
        status: "Published",
        isIndie: false,
        role: "Freelance Unity Developer",
        platform: ["Android", "iOS"],
        genre: "Match-3 Puzzle",
        clientName: "Fashion Casual Games Publisher",
        description: "A stylish match-3 puzzle game where players swap and match trendy shoes to clear levels and unlock fashion rewards.",
        image: "assets/images/sneaker_legend_1.png",
        logoIcon: "assets/logos/joystick.png",
        technologies: ["Unity 3D", "C#", "Match-3 Logic Engine", "Particle Systems", "UGUI"],
        contribution: [
            "Developed responsive match-3 grid matching algorithm and swap mechanics",
            "Created special power-up abilities ('Heel Bomb', 'Sneaker Swipe')",
            "Integrated level progression, star rating systems, and smooth UI animations",
            "Optimized rendering and particle VFX for smooth 60 FPS performance on mid-range phones"
        ],
        screenshots: ["assets/images/sneaker_legend_2.png", "assets/images/sneaker_legend_3.png"],
        videoUrl: "https://drive.google.com/file/d/1Tk93rEpaub2AV5f70RWO1LBMGlvYtuRW/view?usp=sharing",

        projectUrl: "",
        googlePlayUrl: "https://play.google.com/store/apps/details?id=com.thesneakerlegend.app&hl",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "zion-kids",
        title: "Zion Kids Game",
        category: ["Client Projects", "Mobile Games", "Published Games"],
        status: "Published",
        isIndie: false,
        role: "Senior Unity Developer",
        platform: ["Android", "iOS"],
        genre: "Educational Multi-App",
        clientName: "Educational App Studio",
        description: "The ultimate interactive educational application for children, featuring 15 different interactive games and lessons.",
        image: "assets/images/zion_kids_cover.png",
        logoIcon: "assets/logos/joystick.png",
        technologies: ["Unity 3D", "C#", "UGUI", "Audio System", "Cross-Platform UI"],
        contribution: [
            "Implemented 15 interactive educational mini-games within a unified app ecosystem",
            "Created intuitive touch controls suitable for young children",
            "Optimized asset bundles for fast loading and low download footprint"
        ],
        screenshots: ["assets/images/zion_kids_1.png", "assets/images/zion_kids_2.png"],
        videoUrl: "https://drive.google.com/file/d/1QCImgVa6V1rqhoTbmGSEiJILerfW6NQ7/view?usp=sharing",

        projectUrl: "",
        googlePlayUrl: "https://zion-kids.en.softonic.com/android",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "gamjo-platform",
        title: "Gamjo Multi-Game Platform",
        category: ["Client Projects", "Multiplayer", "Mobile Games"],
        status: "Published",
        isIndie: false,
        role: "Core Multiplayer Developer",
        platform: ["Android", "iOS"],
        genre: "Multi-Game Lobby Platform",
        clientName: "Gaming Tech Client",
        description: "Multi-game platform including Poker, Rummy, Teen Patti, and Callbreaker with secure real-time multiplayer.",
        image: "assets/images/gamjo_cover.png",
        logoIcon: "assets/logos/ludo_board.png",
        technologies: ["Unity 3D", "C#", "Photon PUN", "REST APIs", "JSON", "Security Encryption"],
        contribution: [
            "Implemented secure multiplayer gameplay logic for Poker, Rummy, and Teen Patti",
            "Built lobby matchmaking, table join flows, and turn timers using Photon",
            "Integrated backend REST APIs for authentication, wallet balance sync, and player profiles"
        ],
        screenshots: ["assets/images/gamjo_1.png", "assets/images/gamjo_2.png"],
        videoUrl: "https://drive.google.com/file/d/1DrCAsxRegpjQ04k9JX3Hu-piUoLQ4v4l/view?usp=sharing",

        projectUrl: "",
        googlePlayUrl: "",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "aircraft-battle",
        title: "3D Aircraft Battle System",
        category: ["Client Projects", "Multiplayer", "Mobile Games"],
        status: "Client Project",
        isIndie: false,
        role: "Senior Unity Developer",
        platform: ["Android", "iOS"],
        genre: "3D Aerial Combat / Shooter",
        clientName: "Private Client",
        description: "Full-featured 3D aircraft dogfight combat game featuring single-player campaign and multiplayer modes with pilot selection, co-pilots, engine upgrades, dynamic power-ups, difficulty setups, and custom bullets and bomb weaponry.",
        image: "assets/images/aircraft_battle_cover.png",
        logoIcon: "assets/logos/gun_target.png",
        technologies: ["Unity 3D", "C#", "Photon Fusion", "3D Flight Physics", "UGUI", "Weapon & Bomb Systems", "AI Combat Bots"],
        contribution: [
            "Architected single-player campaign & real-time multiplayer 3D aerial combat systems",
            "Implemented pilot and co-pilot selection system with unique character passives and stats",
            "Designed plane engine upgrades, bullet fire rates, bomb payloads, and weapon loadout systems",
            "Built dynamic in-flight power-ups, AI enemy wave spawner, and multi-tier difficulty setup UI",
            "Created intuitive level selection and mission progression menus"
        ],
        screenshots: [
            "assets/images/aircraft_battle_2.png",
            "assets/images/aircraft_battle_3.png",
            "assets/images/aircraft_battle_4.png"
        ],
        videoUrl: "https://drive.google.com/file/d/1U_s2oCJ94Xs3uBBjcvUDPVeluUTLqMXm/view?usp=sharing",

        projectUrl: "",
        googlePlayUrl: "",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "ar-car-physics",
        title: "Navneet Youva AR 3D Car Physics",
        category: ["AR / VR", "Client Projects", "Prototypes", "Mobile Games"],
        status: "Published",
        isIndie: false,
        role: "Senior AR Developer",
        platform: ["Android", "iOS"],
        genre: "Augmented Reality Driving",
        clientName: "Navneet NXT",
        description: "Augmented reality 3D car physics driving game with image target tracking, joystick controls, and Facebook score sharing.",
        image: "assets/images/navneet_ar_cover.png",
        logoIcon: "assets/logos/ar_logo.png",
        technologies: ["Unity 3D", "AR Foundation", "C#", "Vehicle Physics", "Facebook SDK"],
        contribution: [
            "Implemented AR book cover image tracking to generate interactive 3D driving worlds",
            "Tuned joystick vehicle physics for realistic AR surface driving",
            "Integrated Google Login and Facebook social score sharing"
        ],
        screenshots: ["assets/images/navneet_ar_1.png", "assets/images/navneet_ar_2.png", "assets/images/navneet_ar_3.png"],
        videoUrl: "https://drive.google.com/file/d/1JTKauwGpmAlllSfOb38YjNIYicLrcoPK/view?usp=sharing",

        projectUrl: "",
        googlePlayUrl: "",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "africas-big-5",
        title: "Africa's Big 5 (AR Learning)",
        category: ["AR / VR", "Client Projects", "Prototypes", "Mobile Games"],
        status: "Published",
        isIndie: false,
        role: "AR Game Developer",
        platform: ["Android", "iOS"],
        genre: "Augmented Reality Educational",
        clientName: "Invisible Fiction",
        description: "An AR educational application for children to learn about wildlife. When cards are detected, 3D animated animals appear with interactive actions.",
        image: "assets/images/africas_big_5_cover.png",
        logoIcon: "assets/logos/ar_logo.png",
        technologies: ["Unity 3D", "AR Image Detection", "C#", "3D Animation", "Mobile Optimization"],
        contribution: [
            "Developed real-time marker tracking for educational animal cards",
            "Integrated 3D animal models, animations, and sound effects",
            "Published on Google Play Store and iOS App Store"
        ],
        screenshots: ["assets/images/africas_big_5_1.png", "assets/images/africas_big_5_2.png", "assets/images/africas_big_5_3.png"],
        videoUrl: "",

        projectUrl: "",
        googlePlayUrl: "",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "pop-it",
        title: "Pop It - Balloon Shooting Game",
        category: ["Client Projects", "Mobile Games"],
        status: "Published",
        isIndie: false,
        role: "Game Developer",
        platform: ["Android", "iOS"],
        genre: "2D Shooting Game",
        clientName: "Siddhi Infosoft",
        description: "A fun 2D balloon shooting game for kids featuring 28 levels, interactive stage maps, spin wheel power-ups, and in-app purchases.",
        image: "assets/images/pop_it_cover.png",
        logoIcon: "assets/logos/gun_target.png",
        technologies: ["Unity 3D", "C#", "Spin Wheel Mechanics", "In-App Purchase", "2D Physics"],
        contribution: [
            "Developed 28 balloon shooting gameplay levels across 4 distinct stages",
            "Created lucky spin wheel power-up reward mechanics",
            "Integrated iOS / Android store IAP purchases"
        ],
        screenshots: ["assets/images/pop_it_1.png", "assets/images/pop_it_2.png", "assets/images/pop_it_3.png"],
        videoUrl: "https://www.youtube.com/watch?v=sww_BIoqjeY",

        projectUrl: "",
        googlePlayUrl: "",
        appStoreUrl: "",
        youtubeUrl: "https://www.youtube.com/watch?v=sww_BIoqjeY",
        githubUrl: ""
    },
    {
        id: "boombox",
        title: "BoomBox (2D Multiplayer)",
        category: ["Multiplayer", "Prototypes", "Client Projects"],
        status: "In Development",
        isIndie: false,
        role: "Multiplayer Unity Developer",
        platform: ["Android", "iOS"],
        genre: "2D Pass & Play Multiplayer",
        description: "Fast-paced 2D multiplayer pass & play game with Photon Realtime support, unlimited simultaneously joined rooms (2, 4, 6 players), app invite room links, and random box blasting mechanics.",
        image: "assets/images/boombox_cover.png",
        logoIcon: "assets/logos/joystick.png",
        technologies: ["Unity 3D", "C#", "Photon Realtime", "App Invite Integration", "AdMob"],
        aiToolsUsed: ["Google Antigravity", "Claude", "Unity MCP"],
        contribution: [
            "Built Photon Realtime room joining and multiplayer state synchronization",
            "Implemented custom app invite room link functionality for friend matches",
            "Designed 2, 4, and 6 player room match logic and player elimination rules"
        ],
        screenshots: ["assets/images/boombox_1.png", "assets/images/boombox_2.png", "assets/images/boombox_3.png"],
        videoUrl: "https://drive.google.com/file/d/15wj33gvxWPNcW_Hiv4nNTLk8OPkvg472/view?usp=sharing",

        projectUrl: "",
        googlePlayUrl: "",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "tank-rumble",
        title: "Tank Rumble (3D AI Battle)",
        category: ["Prototypes", "Client Projects"],
        status: "In Development",
        isIndie: false,
        role: "Senior Unity Developer",
        platform: ["Android", "iOS", "PC"],
        genre: "3D Tank Shooting",
        description: "3D arcade tank shooting battle featuring single-player AI opponent tank systems with multi-type firing behaviors.",
        image: "assets/images/tanki_cover.png",
        logoIcon: "assets/logos/gun_target.png",
        technologies: ["Unity 3D", "C#", "NavMesh AI", "Tank Physics", "Particle Explosions"],
        aiToolsUsed: ["Google Antigravity", "Google AI / Gemini"],
        contribution: [
            "Developed AI tank enemy pathfinding and combat engagement state machines",
            "Tuned 3D tank tread movement physics and turret aiming controls",
            "Implemented projectile impact particle systems and damage calculations"
        ],
        screenshots: ["assets/images/tanki_1.png", "assets/images/tanki_2.png", "assets/images/tanki_3.png"],
        videoUrl: "",

        projectUrl: "",
        googlePlayUrl: "",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "ar-david-goliath",
        title: "AR David n Goliath (4D Animated Story)",
        category: ["AR / VR", "Client Projects", "Prototypes", "Mobile Games"],
        status: "Published",
        isIndie: false,
        role: "Senior AR Developer",
        platform: ["Android", "iOS"],
        genre: "Augmented Reality 4D Story",
        description: "Augmented reality project of David and Goliath animated story in 4D, featuring interactive 3D scene tracking, cinematic story animations, and spatial audio interactions.",
        image: "assets/images/ar_david_goliath_cover.png",
        logoIcon: "assets/logos/ar_logo.png",
        technologies: ["Unity 3D", "AR Foundation", "C#", "4D Animation", "Spatial Audio", "Surface Tracking"],
        aiToolsUsed: ["Google Antigravity", "Claude"],
        contribution: [
            "Architected 4D augmented reality scene triggers for the animated David and Goliath story",
            "Implemented surface tracking and 3D character scale calibration for immersive viewing",
            "Integrated synchronized audio narration, character sound effects, and interactive touch responses"
        ],
        screenshots: ["assets/images/ar_david_goliath_1.png"],
        videoUrl: "",

        projectUrl: "",
        googlePlayUrl: "",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "ar-polar-bear",
        title: "AR Interactive Polar Bear",
        category: ["AR / VR", "Client Projects", "Prototypes", "Mobile Games"],
        status: "Published",
        isIndie: false,
        role: "Senior AR Developer",
        platform: ["Android", "iOS"],
        genre: "Augmented Reality 4D Interaction",
        description: "Augmented reality project in 4D that shows realistic polar bear interaction with lifelike behavior AI, dynamic fur shaders, and interactive touch controls.",
        image: "assets/images/ar_polar_bear_cover.png",
        logoIcon: "assets/logos/ar_logo.png",
        technologies: ["Unity 3D", "AR Foundation", "C#", "Behavior AI", "4D Animation", "Surface Detection"],
        aiToolsUsed: ["Google Antigravity", "Claude"],
        contribution: [
            "Engineered 4D augmented reality experience with realistic polar bear interactions and animations",
            "Implemented surface detection, camera distance tracking, and responsive touch feedback",
            "Optimized high-polygon animal shaders and particle effects for smooth 60 FPS mobile performance"
        ],
        screenshots: ["assets/images/ar_polar_bear_1.png"],
        videoUrl: "https://drive.google.com/file/d/18KFdrzKXa2i7sksyQW-C3uYUJ7jiiogx/view?usp=sharing",

        projectUrl: "",
        googlePlayUrl: "",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "frog-sort",
        title: "Frog Sort : Casual Sorting Game",
        category: ["Client Projects", "Mobile Games", "Published Games"],
        status: "Published",
        isIndie: false,
        role: "Senior Unity Developer",
        platform: ["Android", "iOS"],
        genre: "2D Casual Sorting Game",
        description: "A 2D casual addictive sorting game where players sort colorful frogs onto matching lily pads and jars with fun animations and progressive puzzle levels.",
        image: "assets/images/frog_sort_cover.png",
        logoIcon: "assets/logos/joystick.png",
        technologies: ["Unity 3D", "C#", "2D Sorting Logic Engine", "PlayerProfile State Manager", "UGUI", "AdMob"],
        aiToolsUsed: ["Google Antigravity", "Claude", "Figma"],
        contribution: [
            "Designed and programmed addictive 2D frog color-sorting mechanics and level progression system",
            "Built centralized PlayerProfile state manager handling persistent player resources (coins, power-ups)",
            "Implemented smooth UI transitions, reward animations, and ad monetization"
        ],
        screenshots: ["assets/images/frog_sort_1.png"],
        videoUrl: "",
        projectUrl: "",
        googlePlayUrl: "",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    },
    {
        id: "fruit-sort",
        title: "Fruit Sort : Match-3 Shelf Puzzle",
        category: ["Client Projects", "Mobile Games", "Published Games"],
        status: "Published",
        isIndie: false,
        role: "Senior Unity Developer",
        platform: ["Android", "iOS"],
        genre: "3D Casual Match-3 Sorting Puzzle",
        description: "A casual addictive 3D shelf sorting game where players solve match-3 item puzzles across progressive levels, unlocking new fruit varieties, custom shelf skins, and rewards.",
        image: "assets/images/fruit_sort_cover.png",
        logoIcon: "assets/logos/joystick.png",
        technologies: ["Unity 3D", "C#", "Match-3 Logic Engine", "Shelf Customization System", "UGUI", "AdMob"],
        aiToolsUsed: ["Google Antigravity", "Claude"],
        contribution: [
            "Architected 3D shelf match-3 item placement and sorting puzzle mechanics",
            "Implemented level progression system with unlockable fruit varieties, custom shelf skin selections, and rewards",
            "Optimized 3D item rendering, interaction bounds, and responsive UI animations"
        ],
        screenshots: ["assets/images/fruit_sort_1.png"],
        videoUrl: "",

        projectUrl: "",
        googlePlayUrl: "",
        appStoreUrl: "",
        youtubeUrl: "",
        githubUrl: ""
    }
];

if (typeof window !== 'undefined') {
    window.profile = profile;
    window.aiToolsConfig = aiToolsConfig;
    window.aiWorkflowSteps = aiWorkflowSteps;
    window.services = services;
    window.lifecycleSteps = lifecycleSteps;
    window.projects = projects;
}
