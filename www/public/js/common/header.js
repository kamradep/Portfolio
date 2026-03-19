document.addEventListener('DOMContentLoaded', function() {
            const hamburger = document.querySelector('.hamburger');
            const mobileMenu = document.querySelector('.mobile-menu');
            const overlay = document.querySelector('.overlay');
            
            hamburger.addEventListener('click', function() {
                this.classList.toggle('open');
                mobileMenu.classList.toggle('open');
                overlay.classList.toggle('open');
                
                if (mobileMenu.classList.contains('open')) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = '';
                }
            });
            
            overlay.addEventListener('click', function() {
                hamburger.classList.remove('open');
                mobileMenu.classList.remove('open');
                this.classList.remove('open');
                document.body.style.overflow = '';
            });
            
            const mobileLinks = document.querySelectorAll('.mobile-menu a');
            mobileLinks.forEach(link => {
                link.addEventListener('click', function() {
                    hamburger.classList.remove('open');
                    mobileMenu.classList.remove('open');
                    overlay.classList.remove('open');
                    document.body.style.overflow = '';
                });
            });
        });




const phrases = [
        "Initialisation du système...",
        "Connexion au serveur sécurisé établie.",
        "Analyse des paquets de données en cours.",
        "Accès refusé. Tentative de contournement...",
        "Cryptage AES-256 activé.",
        "Récupération des fichiers corrompus.",
        "Nettoyage des traces numériques.",
        "Déconnexion de l'utilisateur root."
    ];

    const container = document.getElementById('terminal');
    let phraseIndex = 0;

    async function typeSentence(sentence, targetElement) {
        for (const char of sentence) {
            targetElement.textContent += char;
            // Vitesse de frappe (en ms)
            await new Promise(resolve => setTimeout(resolve, 50));
        }
    }

    async function startTerminal() {
        while (true) {
            // 1. Créer une nouvelle ligne
            const newLine = document.createElement('div');
            newLine.className = 'line';
            container.appendChild(newLine);

            // 2. Écrire la phrase
            const currentText = phrases[phraseIndex % phrases.length];
            await typeSentence(currentText, newLine);

            // 3. Gérer le défilement si on dépasse 4 lignes
            const lines = container.getElementsByClassName('line');
            if (lines.length > 4) {
                // On fait monter la première ligne
                const firstLine = lines[0];
                firstLine.style.marginTop = "-30px";
                firstLine.style.opacity = "0";
                
                // On attend la fin de l'animation de montée pour supprimer l'élément
                setTimeout(() => {
                    firstLine.remove();
                }, 500);
            }

            phraseIndex++;
            // Petite pause avant la ligne suivante
            await new Promise(resolve => setTimeout(resolve, 800));
        }
    }

    // Lancer au chargement
    window.onload = startTerminal;
