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

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.6s ease-out';
    observer.observe(section);
});

// ========================================
// SYSTÈME DE MODAL POUR LES PROJETS
// ========================================

const projectsData = {
    1: {
        title: "Wiki Balatro",
        image: "src/files/Balatro.jpg",
        description: "Application web complète permettant de consulter toutes les informations sur le jeu de cartes roguelike Balatro. Cette application offre une interface intuitive pour explorer les différentes cartes, jokers, et stratégies du jeu. Développée avec Blazor pour une expérience utilisateur réactive et moderne, elle utilise PostgreSQL pour stocker et gérer efficacement toutes les données du jeu.",
        tags: ["C#", "PostgreSQL", "Blazor", "ASP.NET Core"]
    },
    2: {
        title: "App Mario Kart",
        image: "src/files/MK8D.avif",
        description: "Application interactive dédiée aux fans de Mario Kart permettant de créer et tester différentes combinaisons de personnages, karts, pneus et parapentes. L'application calcule automatiquement les statistiques finales (vitesse, accélération, maniabilité) pour aider les joueurs à optimiser leurs configurations. Interface développée en PHP avec une gestion dynamique en JavaScript pour une expérience fluide.",
        tags: ["PHP", "JavaScript", "MySQL", "HTML/CSS"]
    },
    3: {
        title: "BailManager",
        image: "src/files/bailManager.png",
        description: "Solution logicielle complète de gestion locative immobilière professionnelle conçue durant mon stage de deuxième année chez Alchiweb.fr. L'application automatise le suivi complet des baux d'habitation, l'enregistrement des coordonnées des locataires, la génération dynamique des quittances de loyer au format PDF et le pointage financier des paiements reçus. L'architecture repose sur un frontend Angular moderne interconnecté à des APIs backend résilientes en C# / ASP.NET Core.",
        tags: ["Angular", "C#", "Blazor", "SQL Server", "Stage"]
    },
    4: {
        title: "Gestion de Parc (OCS / GLPI)",
        image: "src/files/glpi-with-ocs-inventory.jpg",
        description: "Projet d'infrastructure structurant réalisé dans le cadre des compétences du Bloc 1 (Gérer le patrimoine informatique). Déploiement et configuration d'un serveur de gestion d'actifs GLPI synchronisé nativement avec une solution d'inventaire automatisé OCS Inventory. Ce projet inclut le packaging et le déploiement silencieux d'agents d'inventaire sur les postes du parc, l'écriture de règles d'import, l'organisation du catalogue de services (Helpdesk/Ticketing) et le suivi rigoureux du cycle de vie des licences logicielles.",
        tags: ["GLPI", "OCS Inventory", "Linux", "Gestion de Parc", "Bloc 1"]
    }
};

const modal = document.getElementById('projectModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalTags = document.getElementById('modalTags');
const closeBtn = document.querySelector('.close-modal');

function openModal(projectId) {
    const project = projectsData[projectId];
    if (!project) return;

    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    
    // Gérer l'image (vraie image ou emoji)
    if (
        project.image.endsWith('.jpg') ||
        project.image.endsWith('.png') ||
        project.image.endsWith('.avif') ||
        project.image.endsWith('.webp') ||
        project.image.startsWith('http') ||
        project.image.startsWith('src/')
    ) {
        modalImage.src = project.image;
        modalImage.style.display = 'block';
        
        // Restaurer le header par défaut si modifié par un emoji précédemment
        const existingHeader = document.querySelector('.modal-header');
        if (existingHeader.querySelector('.emoji-fallback')) {
            existingHeader.innerHTML = `
                <img id="modalImage" src="${project.image}" alt="Project Image" style="display:block;">
                <span class="close-modal">&times;</span>
            `;
            // Ré-assigner l'événement de fermeture car l'élément HTML a été écrasé
            document.querySelector('.close-modal').onclick = closeModal;
        }
    } else {
        // Cas emoji pour BailManager et GLPI
        modalImage.style.display = 'none';
        document.querySelector('.modal-header').innerHTML = `
            <div class="emoji-fallback" style="display: flex; align-items: center; justify-content: center; height: 300px; font-size: 8rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                ${project.image}
            </div>
            <span class="close-modal">&times;</span>
        `;
        document.querySelector('.close-modal').onclick = closeModal;
    }
    
    modalTags.innerHTML = '';
    project.tags.forEach(tag => {
        const tagElement = document.createElement('span');
        tagElement.className = 'tag';
        tagElement.textContent = tag;
        modalTags.appendChild(tagElement);
    });
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

document.querySelectorAll('.project-card[data-project]').forEach(card => {
    card.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        openModal(projectId);
    });
    card.style.cursor = 'pointer';
});

if (closeBtn) closeBtn.onclick = closeModal;

window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

console.log('✅ Système de modal pour projets mis à jour (4 projets actifs)!');