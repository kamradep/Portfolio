<main>
	<div class="HERO" id="#heropres">
		<video class="bg-video" autoplay loop muted playsinline>
			<source src="../public/video/background/portfolio_1.mp4" type="video/mp4">
		</video>

		<img src="https://images5.alphacoders.com/131/thumb-1920-1315315.jp" class="bg-img" alt="">
		<div class="video-overlay"></div>


		<nav id="sidemenu" >

			<div class="logo-area">
				<div>
					<div class="logo-title">PORTFOLIO</div>
					<span class="logo-sub">The Legends of the Web</span>
				</div>
			</div>

			<button class="menu-item active" onclick="scrollTo(0,0)">
				<svg class="menu-icon" viewbox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
					<rect x="3" y="3" width="7" height="7" />
					<rect x="14" y="3" width="7" height="7" />
					<rect x="3" y="14" width="7" height="7" />
					<rect x="14" y="14" width="7" height="7" />
				</svg>
				<div class="menu-text">
					<span class="menu-label">Accueil</span>
					<span class="menu-desc">Page principale</span>
				</div>
			</button>

			<button class="menu-item" onclick="scrollToSection('about')">
				<svg class="menu-icon" viewbox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
					<circle cx="12" cy="8" r="4" />
					<path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
				</svg>
				<div class="menu-text">
					<span class="menu-label">À Propos</span>
					<span class="menu-desc">Mon parcours</span>
				</div>
			</button>

			<button class="menu-item" onclick="scrollToSection('projects')">
				<svg class="menu-icon" viewbox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
					<rect x="3" y="5" width="18" height="14" rx="1" />
					<path d="M3 9h18" />
				</svg>
				<div class="menu-text">
					<span class="menu-label">Projets</span>
					<span class="menu-desc">Mes réalisations</span>
				</div>
			</button>

			<button class="menu-item" onclick="scrollToSection('skills')">
				<svg class="menu-icon" viewbox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
					<path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" />
				</svg>
				<div class="menu-text">
					<span class="menu-label">Compétences</span>
					<span class="menu-desc">Stack & expertise</span>
				</div>
			</button>

			<button class="menu-item">
				<svg class="menu-icon" viewbox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
					<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
					<circle cx="9" cy="7" r="4" />
					<path d="M23 21v-2a4 4 0 0 0-3-3.87" />
					<path d="M16 3.13a4 4 0 0 1 0 7.75" />
				</svg>
				<div class="menu-text">
					<span class="menu-label">Crew</span>
					<span class="menu-desc">Collaborateurs</span>
				</div>
			</button>

			<div class="menu-sep"></div>

			<button class="menu-item">
				<svg class="menu-icon" viewbox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
					<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
					<polyline points="16 17 21 12 16 7" />
					<line x1="21" y1="12" x2="9" y2="12" />
				</svg>
				<div class="menu-text">
					<span class="menu-label">Contact</span>
					<span class="menu-desc">Prendre contact</span>
				</div>
			</button>
		</nav>

		<!-- HERO SECTION -->
		<div class="hero-content">
			<section id="heropres">
				<div class="hero-tag">The Legends of the web</div>
				<h1 class="hero-name">TIBULEAC DENIS</h1>
				<div class="hero-role">Développeur · Designer · Créateur</div>
				<div class="hero-divider"></div>
				<p class="hero-blurb">Debloque les runes du numériques ,<br>construire ce qui n'a jamais existé.</p>
			</section>
			<div class="topbar-right-conteneur">
				<div class="topbar-right">
					<span class="currency">● 248,750 XP</span>
					<span class="level-badge">LVL 27</span>
					<div>
						<div class="username">Tibuleac</div>
						<div class="rep">19 ans</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	<div class="main">
		<div id="about" class="animate-in">
			<div class="section-header">
				<div class="section-num">01</div>
				<div class="section-titles">
					<span class="section-main">À PROPOS</span>
				</div>
				<div class="section-line"></div>
			</div>

			<div
				class="about-content">
				<!-- TEXTE À GAUCHE -->
				<div class="about-left">
					<div class="about-block">
						<div class="block-title">Je suis
							<b>Tibuleac Denis</b>.
							Photographe, Designer et Développeur Web
						</div>
						<p class="block-body">
							Étudiant en BUT Métiers du Multimédia et de l'Internet (MMI), je me spécialise en design graphique, en photographie et en développement web. Je conçois des contenus visuels percutants et des interfaces modernes pour donner vie à vos projets et vous aider à atteindre vos objectifs.
						</p>
						<p class="block-body">
							Mon ambition est d'évoluer au carrefour de l'informatique et de la création numérique, afin de mettre mes compétences au service de projets ambitieux et variés.
						</p>
					</div>
				</div>

				<!-- IMAGES À DROITE -->
				<div class="about-right">
					<div class="about-images">
						<img src="../public/projets/photo/cars/subaru.jpg" alt="" class="img-large">
						<img src="../public/projets/photo/studio/sergiu.jpg" alt="" class="img-small img-left">
						<img src="../public/projets/photo/paysage/DSC01816.jpg" alt="" class="img-small img-right">
						<img src="../public/projets/photo/web/image.png" alt="" class="img-large">
					</div>
				</div>
			</div>
		</div>

		<!-- PROJECTS SECTION -->
		<div id="projects">
			<div class="section-header">
				<div class="section-num">02</div>
				<div class="section-titles">
					<span class="section-label">Mon Travail</span>
					<span class="section-main">PROJETS</span>
				</div>
				<div class="section-line"></div>
			</div>

			<div
				class="projects-grid">
				<!-- Projet 1 - Image -->
				<div class="project-card">
					<img src="public/projets/photo/Magasine/Portreit LISE MEITNERen.png" alt="Projet 1">
					<div class="project-date">2025</div>
					<div class="project-overlay">
						<div class="project-type">Affiche</div>
						<div class="project-title">Design Graphique</div>
					</div>
				</div>

				<!-- Projet 2 - Vidéo -->
				<div class="project-card">
					<video muted autoplay loop>
						<source src="../public/projets/video/BAD MOMENT.mp4" type="video/mp4">
					</video>
					<div class="project-date">2024</div>
					<div class="project-overlay">
						<div class="project-type">court-métrage</div>
						<div class="project-title">Vidéo</div>
					</div>
				</div>

				<!-- Projet 3 - Image -->
				<div class="project-card">
					<img src="./public/projets/photo/marque/06062026/DSC05709.jpg" alt="Projet 3">
					<div class="project-date">2023</div>
					<div class="project-overlay">
						<div class="project-type">Photographie</div>
						<div class="project-title">Séance Photo</div>
					</div>
				</div>

				<!-- Projet 4 - Vidéo -->
				<div class="project-card">
					<img src="./public/projets/Grand Projets/HIBISKISS/Chartegraphique/logo.png" alt="Projet 4">
					<div class="project-date">2023</div>
					<div class="project-overlay">
						<div class="project-type">Projet</div>
						<div class="project-title">Grand Projet</div>
					</div>
				</div>

				<!-- Projet 5 - Image -->
				<div class="project-card">
					<img class="pjt5" src="./public/projets/photo/web/miomondo.jpg" alt="Projet 5">
					<div class="project-date">2023</div>
					<div class="project-overlay">
						<div class="project-type">Web Design</div>
						<div class="project-title">Interface Web</div>
					</div>
				</div>

				<!-- Projet 6 - Vidéo 
				<div class="project-card">
					<video muted autoplay loop>
						<source src="video3.mp4" type="video/mp4">
					</video>
					<div class="project-date">2022</div>
					<div class="project-overlay">
						<div class="project-type">Documentaire</div>
						<div class="project-title">Reportage</div>
					</div>
				</div>-->
			</div>
			
			<!-- Bouton Voir Plus -->
				<div class="projects-cta">
					<button href="realisations.php" class="btn-see-all">Afficher tout Mes réalisations</button>
				</div>
		</div>

		<!-- COMPETENCES SECTION -->
		<div id="skills">
			<div class="section-header">
				<div class="section-num">03</div>
				<div class="section-titles">
					<span class="section-label">Mes Talents</span>
					<span class="section-main">COMPÉTENCES</span>
				</div>
				<div class="section-line"></div>
			</div>

			<div class="skills-grid">
				<div class="skill-card">
					<div class="skill-icon">🎨</div>
					<div class="skill-name">Identité Visuelle</div>
					<div class="skill-desc">Créer l'identité graphique unique de tes projets</div>
				</div>

				<div class="skill-card">
					<div class="skill-icon">🖼️</div>
					<div class="skill-name">Design Graphique</div>
					<div class="skill-desc">Compositions visuelles percutantes et modernes</div>
				</div>

				<div class="skill-card">
					<div class="skill-icon">💻</div>
					<div class="skill-name">Web Design</div>
					<div class="skill-desc">Interfaces intuitives et esthétiques</div>
				</div>

				<div class="skill-card">
					<div class="skill-icon">⚙️</div>
					<div class="skill-name">Développement Web</div>
					<div class="skill-desc">Sites et applications web fonctionnels</div>
				</div>

				<div class="skill-card">
					<div class="skill-icon">🎬</div>
					<div class="skill-name">Montage Vidéo</div>
					<div class="skill-desc">Édition et post-production vidéo professionnelle</div>
				</div>

				<div class="skill-card">
					<div class="skill-icon">📸</div>
					<div class="skill-name">Montage Photo</div>
					<div class="skill-desc">Retouche et compositing photographique</div>
				</div>
			</div>
		</div>

		<!-- CONTACT SECTION -->
		<div id="contact">
			<div class="contact-content">
				<div class="contact-left">
					<h2 class="contact-title">Contactez-moi</h2>
					<p class="contact-subtitle">Créons ensemble</p>
					<p class="contact-desc">N'hésitez pas à me contacter pour une demande de projet ou obtenir des renseignements.</p>

					<div class="contact-links">
						<div class="contact-item">
							<span class="contact-label">EMAIL</span>
							<a href="mailto:tibuleacdenis4@gmail.com" class="contact-link">tibuleacdenis4@gmail.com</a>
						</div>

						<div class="contact-item">
							<span class="contact-label">LINKEDIN</span>
							<a href="https://www.linkedin.com/in/denis-tibuleac-704a632b6" target="_blank" class="contact-link">@tibuleacdenis</a>
						</div>

						<div class="contact-item">
							<span class="contact-label">YOUTUBE</span>
							<a href="https://www.youtube.com/@karmadp3544" target="_blank" class="contact-link">@tibuleacdenis</a>
						</div>
					</div>
				</div>

				<form class="contact-form">
					<div class="form-row">
						<input type="text" placeholder="Nom" class="form-input" required>
						<input type="email" placeholder="Email" class="form-input" required>
					</div>

					<input type="text" placeholder="Objet" class="form-input form-full" required>

					<textarea placeholder="Votre message" class="form-textarea" required></textarea>

					<button type="submit" class="btn-submit">ENVOYER LE MESSAGE →</button>
				</form>
			</div>
		</div>
	</div>
</main>