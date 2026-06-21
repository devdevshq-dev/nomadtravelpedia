<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NomadTravelVerse | Travel, Exploration & Photography</title>
    <style>
        /* Base Reset & Variables */
        :root {
            --primary-color: #2c3e50;
            --accent-color: #e67e22;
            --bg-color: #f8f9fa;
            --text-color: #333;
            --font-main: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: var(--font-main);
            color: var(--text-color);
            background-color: var(--bg-color);
            line-height: 1.6;
        }

        /* Navigation */
        nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem 5%;
            background-color: rgba(255, 255, 255, 0.95);
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .logo {
            font-size: 1.5rem;
            font-weight: bold;
            color: var(--primary-color);
            text-decoration: none;
            letter-spacing: 1px;
        }

        .nav-links a {
            text-decoration: none;
            color: var(--primary-color);
            margin-left: 2rem;
            font-weight: 500;
            transition: color 0.3s ease;
        }

        .nav-links a:hover {
            color: var(--accent-color);
        }

        /* Hero Section */
        .hero {
            height: 100vh;
            background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), 
                        url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop') center/cover;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            color: white;
            padding: 0 20px;
        }

        .hero h1 {
            font-size: 4rem;
            margin-bottom: 1rem;
            letter-spacing: 2px;
        }

        .hero p {
            font-size: 1.2rem;
            max-width: 600px;
            margin-bottom: 2rem;
        }

        .btn {
            padding: 12px 30px;
            background-color: var(--accent-color);
            color: white;
            text-decoration: none;
            border-radius: 25px;
            font-size: 1.1rem;
            font-weight: bold;
            transition: background 0.3s ease, transform 0.2s ease;
        }

        .btn:hover {
            background-color: #d35400;
            transform: translateY(-2px);
        }

        /* Section Formatting */
        section {
            padding: 5rem 5%;
        }

        .section-title {
            text-align: center;
            font-size: 2.5rem;
            color: var(--primary-color);
            margin-bottom: 3rem;
        }

        /* About Section */
        .about-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
        }

        .about-text h3 {
            font-size: 1.8rem;
            margin-bottom: 1rem;
            color: var(--primary-color);
        }

        .about-image img {
            width: 100%;
            border-radius: 10px;
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }

        /* Gallery Section */
        .gallery-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;
        }

        .gallery-item {
            overflow: hidden;
            border-radius: 8px;
            position: relative;
            cursor: pointer;
        }

        .gallery-item img {
            width: 100%;
            height: 300px;
            object-fit: cover;
            transition: transform 0.5s ease;
            display: block;
        }

        .gallery-item:hover img {
            transform: scale(1.1);
        }

        /* Footer */
        footer {
            background-color: var(--primary-color);
            color: white;
            text-align: center;
            padding: 3rem 5%;
        }

        .social-link {
            display: inline-block;
            margin-top: 1.5rem;
            font-size: 1.2rem;
            color: var(--accent-color);
            text-decoration: none;
            font-weight: bold;
        }

        .social-link:hover {
            text-decoration: underline;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
            .hero h1 { font-size: 2.5rem; }
            .about-grid { grid-template-columns: 1fr; gap: 2rem; }
            .nav-links { display: none; /* Simplified for mobile */ }
        }
    </style>
</head>
<body>

    <!-- Navigation -->
    <nav>
        <a href="#" class="logo">NomadTravelVerse</a>
        <div class="nav-links">
            <a href="#about">About</a>
            <a href="#gallery">Photography</a>
            <a href="#instagram">Instagram</a>
        </div>
    </nav>

    <!-- Hero Section -->
    <header class="hero">
        <h1>Wander. Capture. Share.</h1>
        <p>Join me on a journey across the globe as we explore hidden gems, embrace new cultures, and freeze fleeting moments in time.</p>
        <a href="#gallery" class="btn">View the Gallery</a>
    </header>

    <!-- About Section -->
    <section id="about">
        <h2 class="section-title">The Art of Exploration</h2>
        <div class="about-grid">
            <div class="about-text">
                <h3>More Than Just Destinations</h3>
                <p>NomadTravelVerse is dedicated to the raw, authentic spirit of travel. It's not just about ticking locations off a map; it's about the stories we collect, the people we meet, and the perspectives we shift along the way.</p>
                <br>
                <p>Equipped with a camera and an endless curiosity, my goal is to bring the world's most breathtaking landscapes and intimate street scenes directly to your screen.</p>
            </div>
            <div class="about-image">
                <!-- Placeholder for a personal/action shot -->
                <img src="https://images.unsplash.com/photo-1506905925206-3c4fe8e427b0?q=80&w=2070&auto=format&fit=crop" alt="Explorer with a camera">
            </div>
        </div>
    </section>

    <!-- Photography Gallery -->
    <section id="gallery">
        <h2 class="section-title">Captured Moments</h2>
        <div class="gallery-grid">
            <!-- Image 1 -->
            <div class="gallery-item">
                <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop" alt="Mountain landscape">
            </div>
            <!-- Image 2 -->
            <div class="gallery-item">
                <img src="https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?q=80&w=1974&auto=format&fit=crop" alt="Rain forest">
            </div>
            <!-- Image 3 -->
            <div class="gallery-item">
                <img src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2070&auto=format&fit=crop" alt="Alpine lake">
            </div>
            <!-- Image 4 -->
            <div class="gallery-item">
                <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop" alt="Coastal view">
            </div>
            <!-- Image 5 -->
            <div class="gallery-item">
                <img src="https://images.unsplash.com/photo-1516483638261-f4085ee6b607?q=80&w=1974&auto=format&fit=crop" alt="City exploration">
            </div>
            <!-- Image 6 -->
            <div class="gallery-item">
                <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2074&auto=format&fit=crop" alt="Nature trail">
            </div>
        </div>
    </section>

    <!-- Footer & CTA -->
    <footer id="instagram">
        <h2>Ready for the next adventure?</h2>
        <p>Follow the journey on Instagram for daily travel inspiration and photography.</p>
        <a href="https://instagram.com/NomadTravelVerse" target="_blank" rel="noopener noreferrer" class="social-link">
            @NomadTravelVerse
        </a>
        <div style="margin-top: 3rem; font-size: 0.9rem; opacity: 0.7;">
            &copy; 2026 NomadTravelVerse. All rights reserved.
        </div>
    </footer>

</body>
</html>
