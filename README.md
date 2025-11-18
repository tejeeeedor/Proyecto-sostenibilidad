<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Metales Solares Corp. - Empresa líder en energía solar y sostenibilidad. Monitor en tiempo real de nuestro impacto ambiental y económico.">
    <meta name="keywords" content="energía solar, sostenibilidad, metalurgia, paneles solares, impacto ambiental">
    <title>Metales Solares Corp. - Monitor Solar Completo</title>
    <link href="https://fonts.googleapis.com/css2?fhttp://127.0.0.1:5500/index.htmlamily=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --primary-blue: #2563eb;
            --dark-blue: #1e3a8a;
            --light-blue: #e0f2f1;
            --accent-yellow: #fbbf24;
            --success-green: #16a34a;
            --text-dark: #222;
            --text-light: #444;
            --transition: all 0.3s ease;
        }

        html {
            scroll-behavior: smooth;
        }

        body {
            font-family: 'Poppins', sans-serif;
            color: var(--text-dark);
            background: linear-gradient(to bottom, #e0f2f1 0%, #b2dfdb 50%, #80cbc4 100%);
            background-attachment: fixed;
            line-height: 1.6;
        }

        /* Mejoras de accesibilidad - saltar navegación */
        .skip-link {
            position: absolute;
            top: -40px;
            left: 6px;
            background: var(--dark-blue);
            color: white;
            padding: 8px 12px;
            z-index: 1000;
            text-decoration: none;
            border-radius: 0 0 4px 4px;
            font-weight: 600;
            transition: var(--transition);
        }

        .skip-link:focus {
            top: 0;
        }

        /* Header */
        header {
            background: linear-gradient(90deg, var(--accent-yellow), var(--primary-blue));
            color: white;
            text-align: center;
            padding: 2.5rem 1rem;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            position: relative;
            overflow: hidden;
        }

        header::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" opacity="0.1"><path fill="white" d="M50 15a5 5 0 0 1 5 5v20a5 5 0 0 1-10 0V20a5 5 0 0 1 5-5zm23.3 7.3a5 5 0 0 1 0 7l-14 14a5 5 0 0 1-7-7l14-14a5 5 0 0 1 7 0zm-46.6 0a5 5 0 0 1 7 0l14 14a5 5 0 0 1-7 7l-14-14a5 5 0 0 1 0-7zm23.3 46.7a5 5 0 0 1-5-5v-20a5 5 0 0 1 10 0v20a5 5 0 0 1-5 5zm-23.3-7.3a5 5 0 0 1 0-7l14-14a5 5 0 0 1 7 7l-14 14a5 5 0 0 1-7 0zm46.6 0a5 5 0 0 1-7 0l-14-14a5 5 0 0 1 7-7l14 14a5 5 0 0 1 0 7z"/></svg>');
            opacity: 0.1;
        }

        header h1 {
            margin: 0;
            font-size: 2.5rem;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
            position: relative;
        }

        header p {
            font-size: 1.2rem;
            margin-top: 0.5rem;
            opacity: 0.95;
            position: relative;
        }

        /* Navegación */
        nav {
            background-color: var(--dark-blue);
            display: flex;
            justify-content: center;
            gap: 2rem;
            padding: 0.75rem 0;
            position: sticky;
            top: 0;
            z-index: 100;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        nav a {
            color: white;
            text-decoration: none;
            font-weight: 500;
            transition: var(--transition);
            padding: 0.5rem 1rem;
            border-radius: 4px;
            position: relative;
            min-height: 44px;
            display: flex;
            align-items: center;
        }

        nav a:hover,
        nav a:focus {
            color: #facc15;
            background-color: rgba(255, 255, 255, 0.1);
            outline: 2px solid #facc15;
        }

        nav a::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            width: 0;
            height: 2px;
            background: #facc15;
            transition: var(--transition);
            transform: translateX(-50%);
        }

        nav a:hover::after {
            width: 80%;
        }

        /* Contenedor principal */
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem 1rem;
        }

        /* Sección Inicio - Info Compañía */
        .company-intro {
            background: white;
            border-radius: 15px;
            padding: 2.5rem;
            margin-bottom: 3rem;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            opacity: 0;
            transform: translateY(20px);
            animation: fadeInUp 0.8s ease forwards;
        }

        @keyframes fadeInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .company-intro h2 {
            color: var(--primary-blue);
            font-size: 2rem;
            margin-bottom: 1.5rem;
            text-align: center;
        }

        .company-intro p {
            text-align: justify;
            line-height: 1.8;
            margin-bottom: 1rem;
            color: var(--text-light);
        }

        .mission-vision {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-top: 2rem;
        }

        .mission-box {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 2rem;
            border-radius: 12px;
            text-align: center;
            transition: var(--transition);
            transform: translateZ(0);
        }

        .mission-box:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        }

        .mission-box h3 {
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }

        /* Sección Títulos */
        .section-title {
            text-align: center;
            color: var(--primary-blue);
            font-size: 2.2rem;
            margin: 3rem 0 2rem 0;
            position: relative;
            padding-bottom: 1rem;
        }

        .section-title::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 100px;
            height: 3px;
            background: linear-gradient(90deg, var(--accent-yellow), var(--primary-blue));
            border-radius: 2px;
        }

        /* Panel Info Generación Limpia */
        .panel-info {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-around;
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            padding: 2rem;
            margin: 2rem 0;
            opacity: 0;
            animation: fadeIn 0.8s ease 0.3s forwards;
        }

        @keyframes fadeIn {
            to { opacity: 1; }
        }

        .panel-info div {
            flex: 1 1 250px;
            margin: 1rem;
            text-align: center;
            transition: var(--transition);
            padding: 1rem;
            border-radius: 8px;
        }

        .panel-info div:hover {
            background: rgba(37, 99, 235, 0.05);
        }

        .panel-info h3 {
            color: var(--dark-blue);
            margin-bottom: 0.5rem;
            font-size: 1.3rem;
        }

        .panel-info strong {
            color: var(--success-green);
            font-size: 1.2rem;
        }

        .counter {
            font-size: 2.5rem;
            color: var(--success-green);
            font-weight: 700;
            margin: 1rem 0;
        }

        /* Monitor de Impacto */
        .monitor-section {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 20px;
            padding: 3rem 2rem;
            margin: 3rem 0;
            color: white;
            position: relative;
            overflow: hidden;
        }

        .monitor-section::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" opacity="0.05"><path fill="white" d="M50 15a5 5 0 0 1 5 5v20a5 5 0 0 1-10 0V20a5 5 0 0 1 5-5zm23.3 7.3a5 5 0 0 1 0 7l-14 14a5 5 0 0 1-7-7l14-14a5 5 0 0 1 7 0zm-46.6 0a5 5 0 0 1 7 0l14 14a5 5 0 0 1-7 7l-14-14a5 5 0 0 1 0-7zm23.3 46.7a5 5 0 0 1-5-5v-20a5 5 0 0 1 10 0v20a5 5 0 0 1-5 5zm-23.3-7.3a5 5 0 0 1 0-7l14-14a5 5 0 0 1 7 7l-14 14a5 5 0 0 1-7 0zm46.6 0a5 5 0 0 1-7 0l-14-14a5 5 0 0 1 7-7l14 14a5 5 0 0 1 0 7z"/></svg>');
            opacity: 0.1;
        }

        .monitor-header {
            text-align: center;
            margin-bottom: 2rem;
            position: relative;
        }

        .monitor-header h2 {
            color: white;
            font-size: 2.5rem;
            margin-bottom: 1rem;
        }

        .refresh-button {
            margin-top: 1rem;
            padding: 1rem 2.5rem;
            font-size: 1.2rem;
            font-weight: bold;
            color: white;
            background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
            border: none;
            border-radius: 50px;
            cursor: pointer;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            transition: var(--transition);
            position: relative;
            overflow: hidden;
            min-height: 44px;
            display: flex;
            align-items: center;
            justify-content: center;m.olivercano@edu.gva.es
        }

        .refresh-button::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transition: 0.5s;
        }

        .refresh-button:hover::before {
            left: 100%;
        }

        .refresh-button:hover,
        .refresh-button:focus {
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.4);
            outline: 2px solid white;
        }

        .refresh-button:active {
            transform: translateY(0);
        }

        .refresh-button.updating {
            animation: spin 1s linear;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        /* Métricas Principales */
        .main-metrics {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 2rem;
            margin: 2rem 0;
            position: relative;
        }http://127.0.0.1:5500/index.html

        .metric-card {
            background: white;
            padding: 2rem;
            border-radius: 15px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);
            text-align: center;
            transition: var(--transition);
            transform: translateZ(0);
            will-change: transform;
            position: relative;
            overflow: hidden;
        }

        .metric-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 5px;
            background: linear-gradient(90deg, #667eea, #764ba2);
        }

        .metric-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 12px 25px rgba(0,0,0,0.3);
        }

        .metric-icon {
            font-size: 3.5rem;
            margin-bottom: 1rem;
            display: block;
        }

        .metric-label {
            font-size: 1.1rem;
            color: #666;
            margin-bottom: 0.5rem;
            font-weight: 600;
        }

        .metric-value {
            font-size: 3rem;
            font-weight: bold;
            color: #667eea;
            margin: 1rem 0;
            transition: var(--transition);
        }

        .metric-description {
            font-size: 0.95rem;
            color: #999;
        }

        /* ROI Destacado */
        .roi-highlight {
            background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
            color: white;
            padding: 2.5rem;
            border-radius: 20px;
            text-align: center;
            margin: 2rem 0;
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);
            position: relative;
            overflow: hidden;
        }

        .roi-highlight::before {
            content: "";
            position: absolute;http://127.0.0.1:5500/index.html
            height: 200%;
            background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
            animation: pulse 6s infinite linear;
        }

        @keyframes pulse {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .roi-highlight h3 {
            font-size: 2rem;
            margin-bottom: 1rem;
            position: relative;
        }

        .roi-value {
            font-size: 4.5rem;
            font-weight: bold;
            margin: 1rem 0;
            position: relative;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
        }

        .roi-subtitle {
            font-size: 1.3rem;
            margin-top: 1rem;
            position: relative;
        }

        .roi-detail {
            font-size: 1.1rem;
            margin-top: 1rem;
            padding: 1rem;
            background: rgba(255,255,255,0.2);
            border-radius: 10px;
            position: relative;
        }

        /* Impacto Grid */
        .impact-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 1.5rem;
            margin: 2rem 0;
            position: relative;
        }

        .impact-card {
            background: white;
            padding: 1.5rem;
            border-radius: 12px;
            text-align: center;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            border-left: 5px solid #667eea;
            transition: var(--transition);
            transform: translateZ(0);
        }

        .impact-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 15px rgba(0,0,0,0.15);
        }

        .impact-value {
            font-size: 2.5rem;
            font-weight: bold;
            color: #667eea;
            margin: 0.5rem 0;
            transition: var(--transition);
        }

        .impact-label {
            font-size: 1rem;
            color: #666;
            line-height: 1.4;
        }

        /* Panel de Comparación */
        .comparison-panel {
            background: white;
            padding: 2.5rem;
            border-radius: 15px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            margin: 2rem 0;
            position: relative;
        }

        .comparison-panel h3 {
            text-align: center;
            color: var(--dark-blue);
            font-size: 1.8rem;
            margin-bottom: 2rem;
            position: relative;
        }

        .comparison-bars {
            display: grid;
            gap: 1.5rem;
        }

        .comparison-item {
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .comparison-label {
            min-width: 180px;
            font-weight: 600;
            color: #333;
        }

        .bar-container {
            flex: 1;
            background: #f0f0f0;
            border-radius: 10px;
            height: 35px;
            position: relative;
            overflow: hidden;
            box-shadow: inset 0 1px 3px rgba(0,0,0,0.1);
        }

        .bar-fill {
            height: 100%;
            background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            padding-right: 1rem;
            color: white;
            font-weight: bold;
            transition: width 2s ease-out;
            position: relative;
            overflow: hidden;
        }

        .bar-fill::after {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
            animation: shimmer 2s infinite;
        }

        @keyframes shimmer {
            0% { left: -100%; }
            100% { left: 100%; }
        }

        /* Footer */
        footer {
            background-color: var(--dark-blue);
            color: white;
            text-align: center;
            padding: 2rem 1rem;
            margin-top: 4rem;
            position: relative;
        }

        footer::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--accent-yellow), var(--primary-blue));
        }

        footer p {
            margin: 0.5rem 0;
        }

        /* Responsive */
        @media (max-width: 768px) {
            header h1 {
                font-size: 1.8rem;
            }

            nav {
                flex-direction: column;
                gap: 0.5rem;
                padding: 0.5rem;
            }

            .metric-value {
                font-size: 2.2rem;
            }

            .roi-value {
                font-size: 3rem;
            }

            .comparison-item {
                flex-direction: column;
                align-items: flex-start;
            }

            .comparison-label {
                min-width: auto;
                margin-bottom: 0.5rem;
            }

            .bar-container {
                width: 100%;
            }

            .mission-vision {
                grid-template-columns: 1fr;
            }
        }

        @media (max-width: 480px) {
            .metric-value {
                font-size: 1.8rem;
            }
            
            .roi-value {
                font-size: 2.5rem;
            }
            
            .section-title {
                font-size: 1.8rem;
            }
            
            .company-intro, .panel-info {
                padding: 1.5rem;
            }
        }

        /* Mejoras de accesibilidad - alto contraste */
        @media (prefers-contrast: high) {
            .metric-card,
            .impact-card,
            .comparison-panel,
            .company-intro {
                border: 2px solid var(--dark-blue);
            }
            
            .metric-value,
            .impact-value {
                color: var(--dark-blue);
            }
            
            .bar-fill {
                background: var(--dark-blue);
            }
        }

        /* Modo reducido de movimiento */
        @media (prefers-reduced-motion: reduce) {
            * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        }

        /* Estados de carga mejorados */
        .loading {
            opacity: 0.7;
            pointer-events: none;
        }

        .skeleton {
            background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
            background-size: 200% 100%;
            animation: loading 1.5s infinite;
            border-radius: 4px;
            color: transparent;
        }

        @keyframes loading {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
        }
    </style>
</head>
<body>
    <!-- Enlace para saltar navegación (accesibilidad) -->
    <a href="#main-content" class="skip-link">Saltar a contenido principal</a>

    <header role="banner">
        <h1><span aria-hidden="true">☀️</span> Metales Solares Corp.</h1>
        <p>Energía limpia para un futuro sostenible</p>
    </header>

    <nav role="navigation" aria-label="Navegación principal">
        <a href="#inicio">Inicio</a>
        <a href="#generacion">Generación Limpia</a>
        <a href="#monitor">Monitor de Impacto</a>
        <a href="#inversion">Caso de Inversión</a>
    </nav>

    <main id="main-content" class="container" role="main">
        <!-- SECCIÓN INICIO: Información de la Compañía -->
        <section id="inicio" class="company-intro">
            <header>
                <h2>Quiénes Somos</h2>
            </header>
            <article>
                <p>
                    <strong>Metales Solares, Corp.</strong> es una empresa líder en la industria metalúrgica que ha dado un paso revolucionario hacia la sostenibilidad. Fundada con la visión de combinar la excelencia en manufactura con la responsabilidad ambiental, hemos migrado parcialmente a la energía solar, convirtiéndonos en pioneros de la transformación verde en nuestro sector.
                </p>
                <p>
                    Nuestra instalación solar de última generación no solo reduce nuestra huella de carbono, sino que también garantiza la estabilidad operativa y reduce significativamente nuestros costos energéticos. Con más de 1,200 paneles solares instalados y una capacidad de 480 kWp, estamos produciendo energía limpia que impulsa nuestras líneas de producción día a día.
                </p>
                <p>
                    Este monitor web ha sido diseñado para demostrar de manera transparente y medible el retorno de nuestra inversión verde. Aquí podrás ver en tiempo real el impacto económico y ambiental de nuestra decisión estratégica de invertir en energía solar.
                </p>
            </article>

            <div class="mission-vision">
                <article class="mission-box">
                    <h3><span aria-hidden="true">🎯</span> Nuestra Misión</h3>
                    <p>Liderar la industria metalúrgica con prácticas sostenibles que generen valor económico y protejan el medio ambiente para las futuras generaciones.</p>
                </article>
                <article class="mission-box">
                    <h3><span aria-hidden="true">🌟</span> Nuestra Visión</h3>
                    <p>Ser reconocidos como la empresa metalúrgica más innovadora y sostenible, demostrando que rentabilidad y responsabilidad ambiental van de la mano.</p>
                </article>
            </div>
        </section>

        <!-- SECCIÓN GENERACIÓN LIMPIA -->
        <section id="generacion">
            <h2 class="section-title">Generación Limpia</h2>
            <p style="font-size: 1.2rem; text-align: center; margin-bottom: 1rem; color: var(--primary-blue); font-weight: 600;">
                Metales Solares, Corp. — Energía que impulsa el futuro.
            </p>
            
            <div style="background: white; padding: 2rem; border-radius: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); margin-bottom: 2rem;">
                <h3 style="color: var(--primary-blue); font-size: 1.8rem; text-align: center; margin-bottom: 1.5rem;">
                    Transformando la luz del sol en energía productiva
                </h3>
                <p style="text-align: justify; line-height: 1.8; margin-bottom: 1rem; color: var(--text-light);">
                    Nuestra instalación fotovoltaica convierte la radiación solar en electricidad limpia que impulsa la operación de Metales Solares, Corp. Con un sistema de alta eficiencia y monitoreo constante, generamos energía suficiente para alimentar nuestras líneas de producción reduciendo la dependencia de fuentes fósiles.
                </p>
            </div>

            <div class="panel-info">
                <div>
                    <h3>Paneles Instalados</h3>
                    <p><strong>1,200 módulos solares</strong></p>
                </div>
                <div>
                    <h3>Potencia Pico Total</h3>
                    <p><strong>480 kWp</strong></p>
                </div>
                <div>
                    <h3>Superficie Solar</h3>
                    <p><strong>3,200 m²</strong></p>
                </div>
            </div>

            <div class="panel-info" style="background: linear-gradient(135deg, var(--success-green) 0%, #22c55e 100%); color: white;">
                <div>
                    <h3 style="color: white; font-size: 1.5rem;">Energía Generada</h3>
                    <div id="kwh-accumulated" class="counter" style="color: white; font-size: 3rem;" aria-live="polite">0</div>
                    <p style="color: rgba(255,255,255,0.95); font-size: 1.1rem;">kWh acumulados desde la instalación</p>
                </div>
            </div>

            <p style="text-align: center; margin-top: 2rem; font-size: 1.1rem; color: var(--text-light); line-height: 1.8;">
                Gracias a esta generación limpia, hemos evitado miles de kilogramos de CO₂ al año, demostrando que la sostenibilidad puede ir de la mano con la rentabilidad empresarial.
            </p>
        </section>

        <!-- SECCIÓN MONITOR DE AHORRO E IMPACTO -->
        <section id="monitor" class="monitor-section">
            <div class="monitor-header">
                <h2>Monitor de Ahorro e Impacto</h2>
                <p style="font-size: 1.1rem; opacity: 0.95;">Datos en tiempo real que justifican nuestra inversión</p>
                <button class="refresh-button" id="refreshBtn" aria-label="Actualizar datos del monitor">🔄 Actualizar Datos</button>
            </div>

            <!-- Métricas Principales -->
            <div class="main-metrics">
                <div class="metric-card">
                    <div class="metric-icon" aria-hidden="true">⚡</div>
                    <div class="metric-label">Energía Generada</div>
                    <div class="metric-value" id="kwh-counter" aria-live="polite">0</div>
                    <div class="metric-description">kWh este año</div>
                </div>

                <div class="metric-card">
                    <div class="metric-icon" aria-hidden="true">💰</div>
                    <div class="metric-label">Ahorro Económico</div>
                    <div class="metric-value"><span id="savings-counter" aria-live="polite">0</span> €</div>
                    <div class="metric-description">euros ahorrados</div>
                </div>

                <div class="metric-card">
                    <div class="metric-icon" aria-hidden="true">🌍</div>
                    <div class="metric-label">CO₂ Evitado</div>
                    <div class="metric-value" id="co2-counter" aria-live="polite">0</div>
                    <div class="metric-description">toneladas de CO₂</div>
                </div>
            </div>

            <!-- ROI Destacado -->
            <div class="roi-highlight">
                <h3>Retorno de Inversión (ROI)</h3>
                <div class="roi-value"><span id="roi-counter" aria-live="polite">0</span>%</div>
                <div class="roi-subtitle"><span aria-hidden="true">📊</span> Amortización proyectada en <strong>6.5 años</strong></div>
                <div class="roi-detail">
                    <span aria-hidden="true">💵</span> Ahorro anual: <strong>450.000 €</strong> | 
                    <span aria-hidden="true">🔋</span> Vida útil: <strong>25 años</strong> | 
                    <span aria-hidden="true">💎</span> Ahorro total: <strong>8,2 millones €</strong>
                </div>
            </div>

            <!-- Impacto Ambiental -->
            <div class="impact-grid">
                <div class="impact-card">
                    <div class="impact-value"><span aria-hidden="true">🌳</span> <span id="trees-counter" aria-live="polite">0</span></div>
                    <div class="impact-label">Árboles equivalentes plantados</div>
                </div>

                <div class="impact-card">
                    <div class="impact-value"><span aria-hidden="true">🚗</span> <span id="cars-counter" aria-live="polite">0</span></div>
                    <div class="impact-label">Autos fuera de circulación (equiv. anual)</div>
                </div>

                <div class="impact-card">
                    <div class="impact-value"><span aria-hidden="true">🏠</span> <span id="homes-counter" aria-live="polite">0</span></div>
                    <div class="impact-label">Hogares alimentados anualmente</div>
                </div>

                <div class="impact-card">
                    <div class="impact-value"><span id="reduction-counter" aria-live="polite">0</span>%</div>
                    <div class="impact-label">Reducción en costos energéticos</div>
                </div>
            </div>

            <!-- Panel de Comparación -->
            <div class="comparison-panel">
                <h3><span aria-hidden="true">📈</span> Antes vs Después de la Inversión Solar</h3>
                <div class="comparison-bars">
                    <div class="comparison-item">
                        <div class="comparison-label">Costo Energético</div>
                        <div class="bar-container">
                            <div class="bar-fill" id="bar-cost" style="width: 0%" aria-label="Reducción del 65% en costos energéticos">-65%</div>
                        </div>
                    </div>

                    <div class="comparison-item">
                        <div class="comparison-label">Huella de Carbono</div>
                        <div class="bar-container">
                            <div class="bar-fill" id="bar-carbon" style="width: 0%" aria-label="Reducción del 70% en huella de carbono">-70%</div>
                        </div>
                    </div>

                    <div class="comparison-item">
                        <div class="comparison-label">Independencia Red</div>
                        <div class="bar-container">
                            <div class="bar-fill" id="bar-independence" style="width: 0%" aria-label="Aumento del 65% en independencia de la red">+65%</div>
                        </div>
                    </div>

                    <div class="comparison-item">
                        <div class="comparison-label">Valor ESG</div>
                        <div class="bar-container">
                            <div class="bar-fill" id="bar-esg" style="width: 0%" aria-label="Aumento del 85% en valor ESG">+85%</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- SECCIÓN CASO DE INVERSIÓN -->
        <section id="inversion">
            <h2 class="section-title">Caso de Inversión</h2>
            <div class="panel-info" style="margin-top: 2rem;">
                <div>
                    <h3><span aria-hidden="true">💼</span> Inversión Inicial</h3>
                    <p><strong>2.900.000 €</strong></p>
                    <p style="margin-top: 0.5rem; color: #666;">Sistema de 2.5 MW con garantías extendidas</p>
                </div>
                <div>
                    <h3><span aria-hidden="true">📈</span> Ahorro Anual</h3>
                    <p><strong>450.000 €</strong></p>
                    <p style="margin-top: 0.5rem; color: #666;">Basado en 4,040,000 kWh anuales</p>
                </div>
                <div>
                    <h3><span aria-hidden="true">⏱️</span> Amortización</h3>
                    <p><strong>6.5 años</strong></p>
                    <p style="margin-top: 0.5rem; color: #666;">18.5 años adicionales de ahorro neto</p>
                </div>
            </div>

            <div class="roi-highlight" style="background: linear-gradient(135deg, var(--dark-blue) 0%, var(--primary-blue) 100%);">
                <h3>Ahorro Total Proyectado (25 años)</h3>
                <div class="roi-value">8,2M €</div>
                <p style="font-size: 1.2rem;">Millones de euros en ahorro neto después de recuperar la inversión inicial</p>
                <p style="margin-top: 1rem; opacity: 0.9; font-size: 1.1rem;">ROI de 282% sobre la vida útil del sistema</p>
            </div>
        </section>
    </main>

    <footer role="contentinfo">
        <p><strong>© 2025 Metales Solares Corp.</strong></p>
        <p>Energía limpia para un futuro brillante</p>
        <p style="opacity: 0.8; font-size: 0.9rem; margin-top: 0.5rem;">Monitor Web con datos simulados para fines demostrativos</p>
    </footer>

    <script>
        // Función mejorada para animar contadores usando requestAnimationFrame
        function animateCounter(elementId, targetValue, duration, suffix = '') {
            const element = document.getElementById(elementId);
            let startTime = null;
            
            function animation(currentTime) {
                if (!startTime) startTime = currentTime;
                const progress = Math.min((currentTime - startTime) / duration, 1);
                const currentValue = Math.floor(progress * targetValue);
                
                element.textContent = currentValue.toLocaleString('es-ES') + suffix;
                
                if (progress < 1) {
                    requestAnimationFrame(animation);
                }
            }
            requestAnimationFrame(animation);
        }

        // Función para animar barras
        function animateBar(barId, targetWidth, delay = 0) {
            setTimeout(() => {
                const bar = document.getElementById(barId);
                bar.style.width = targetWidth + '%';
            }, delay);
        }

        // Generar datos aleatorios realistas (en euros)
        function generateRandomData() {
            return {
                kwh: Math.floor(3800000 + Math.random() * 400000),
                savings: Math.floor(420000 + Math.random() * 60000), // En euros
                co2: Math.floor(2600 + Math.random() * 400),
                roi: Math.floor(270 + Math.random() * 25),
                trees: Math.floor(43000 + Math.random() * 8000),
                cars: Math.floor(560 + Math.random() * 100),
                homes: Math.floor(350 + Math.random() * 50),
                reduction: Math.floor(60 + Math.random() * 10),
                barCost: Math.floor(60 + Math.random() * 10),
                barCarbon: Math.floor(65 + Math.random() * 10),
                barIndependence: Math.floor(60 + Math.random() * 10),
                barEsg: Math.floor(80 + Math.random() * 10)
            };
        }

        // Actualizar todos los datos
        function updateAllData() {
            const data = generateRandomData();
            
            // Resetear barras
            document.getElementById('bar-cost').style.width = '0%';
            document.getElementById('bar-carbon').style.width = '0%';
            document.getElementById('bar-independence').style.width = '0%';
            document.getElementById('bar-esg').style.width = '0%';
            
            // Animar métricas
            animateCounter('kwh-counter', data.kwh, 2500);
            animateCounter('savings-counter', data.savings, 2500);
            animateCounter('co2-counter', data.co2, 2500);
            animateCounter('roi-counter', data.roi, 2000);
            animateCounter('trees-counter', data.trees, 3000);
            animateCounter('cars-counter', data.cars, 2500);
            animateCounter('homes-counter', data.homes, 2500);
            animateCounter('reduction-counter', data.reduction, 2000);

            // Animar barras
            animateBar('bar-cost', data.barCost, 500);
            animateBar('bar-carbon', data.barCarbon, 800);
            animateBar('bar-independence', data.barIndependence, 1100);
            animateBar('bar-esg', data.barEsg, 1400);
        }

        // Cargar página
        window.addEventListener('load', () => {
            // Contador acumulado fijo
            animateCounter('kwh-accumulated', 875000, 2500);
            
            // Datos del monitor
            updateAllData();
        });

        // Botón actualizar
        document.addEventListener('DOMContentLoaded', () => {
            const refreshBtn = document.getElementById('refreshBtn');
            
            refreshBtn.addEventListener('click', () => {
                refreshBtn.classList.add('updating');
                updateAllData();
                
                setTimeout(() => {
                    refreshBtn.classList.remove('updating');
                }, 1000);
            });
            
            // Permitir actualizar con tecla Enter
            refreshBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    refreshBtn.click();
                }
            });
        });

        // Scroll suave mejorado
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Intersection Observer para animaciones al hacer scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observar elementos para animaciones
        document.addEventListener('DOMContentLoaded', () => {
            const elementsToAnimate = document.querySelectorAll('.company-intro, .panel-info, .metric-card, .impact-card');
            elementsToAnimate.forEach(el => {
                observer.observe(el);
            });
        });
    </script>
</body>
</html>
