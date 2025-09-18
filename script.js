// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle && themeToggle.querySelector('i');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (themeIcon) {
      themeIcon.classList.toggle('fa-moon');
      themeIcon.classList.toggle('fa-sun');
    }
  });
}

// Certificates (paths point to assets/certificates/)
const certificates = {
  mern: {
    title: "MERN Stack Developer Certification",
    image: "assets/certificates/mern.png",
    description: "This certificate validates proficiency in MongoDB, Express.js, React.js, and Node.js",
    issuer: "Code Academy",
    date: "June 2022",
    download: "assets/certificates/mern.pdf"
  },
  aws: {
    title: "AWS Cloud Practitioner",
    image: "assets/certificates/aws.png",
    description: "This certification demonstrates foundational knowledge of AWS Cloud services",
    issuer: "Amazon Web Services",
    date: "March 2021",
    download: "assets/certificates/aws.pdf"
  },
  react: {
    title: "React.js Developer Certification",
    image: "assets/certificates/react.png",
    description: "This certification validates advanced skills in React.js development",
    issuer: "Meta",
    date: "November 2020",
    download: "assets/certificates/react.pdf"
  }
};

// Projects (images point to assets/projects/)
const projects = {
  ecommerce: {
    title: "E-Commerce Platform",
    images: [
      "assets/projects/ecommerce-1.png",
      "assets/projects/ecommerce-2.png",
      "assets/projects/ecommerce-3.png"
    ],
    description: "A full-stack e-commerce application built with MERN stack with payment integration, user authentication, and admin dashboard.",
    features: "User authentication, Product catalog, Shopping cart, Payment integration, Order management, Admin dashboard",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    liveLink: "#",
    githubLink: "#"
  },
  taskmanager: {
    title: "Task Management App",
    images: [
      "assets/projects/portfolio-1.png",
      "assets/projects/portfolio-2.png",
      "assets/projects/portfolio-3.png"
    ],
    description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
    features: "Real-time updates, Drag-and-drop interface, Team collaboration, Task categories, Due date reminders, Progress tracking",
    technologies: ["React", "Socket.io", "Node.js", "MongoDB", "Express"],
    liveLink: "#",
    githubLink: "#"
  }
};

// Modal elements for certificates
const certificateCards = document.querySelectorAll('.certificate-card');
const certificateModal = document.getElementById('certificateModal');
const closeCertificateModal = document.getElementById('closeCertificateModal');
const modalCertificateTitle = document.getElementById('modalCertificateTitle');
const modalCertificateImage = document.getElementById('modalCertificateImage');
const modalCertificateDescription = document.getElementById('modalCertificateDescription');
const modalCertificateIssuer = document.getElementById('modalCertificateIssuer');
const modalCertificateDate = document.getElementById('modalCertificateDate');
const modalCertificateDownload = document.getElementById('modalCertificateDownload');

certificateCards.forEach(card => {
  card.addEventListener('click', () => {
    const certType = card.getAttribute('data-certificate');
    const certData = certificates[certType];
    if (!certData) return;
    modalCertificateTitle.textContent = certData.title;
    modalCertificateImage.src = certData.image;
    modalCertificateDescription.textContent = certData.description;
    modalCertificateIssuer.textContent = `Issuer: ${certData.issuer}`;
    modalCertificateDate.textContent = `Date: ${certData.date}`;
    modalCertificateDownload.href = certData.download;
    certificateModal.style.display = 'flex';
  });
});
if (closeCertificateModal) {
  closeCertificateModal.addEventListener('click', () => certificateModal.style.display = 'none');
}

// Project modal logic
const projectCards = document.querySelectorAll('.project-card');
const projectModal = document.getElementById('projectModal');
const closeProjectModal = document.getElementById('closeProjectModal');
const modalProjectTitle = document.getElementById('modalProjectTitle');
const carouselImage1 = document.getElementById('carouselImage1');
const carouselImage2 = document.getElementById('carouselImage2');
const carouselImage3 = document.getElementById('carouselImage3');
const modalProjectDescription = document.getElementById('modalProjectDescription');
const modalProjectFeatures = document.getElementById('modalProjectFeatures');
const modalProjectTech = document.getElementById('modalProjectTech');
const modalProjectLive = document.getElementById('modalProjectLive');
const modalProjectGitHub = document.getElementById('modalProjectGitHub');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const carouselContainer = document.getElementById('carouselContainer');
const carouselDots = document.querySelectorAll('.carousel-dot');

let currentSlide = 0;

projectCards.forEach(card => {
  card.addEventListener('click', () => {
    const projectType = card.getAttribute('data-project');
    const projectData = projects[projectType];
    if (!projectData) return;
    modalProjectTitle.textContent = projectData.title;
    carouselImage1.src = projectData.images[0] || '';
    carouselImage2.src = projectData.images[1] || '';
    carouselImage3.src = projectData.images[2] || '';
    modalProjectDescription.textContent = projectData.description;
    modalProjectFeatures.textContent = `Key Features: ${projectData.features}`;
    modalProjectTech.innerHTML = '';
    projectData.technologies.forEach(tech => {
      const tag = document.createElement('span');
      tag.className = 'tech-tag';
      tag.textContent = tech;
      modalProjectTech.appendChild(tag);
    });
    modalProjectLive.href = projectData.liveLink;
    modalProjectGitHub.href = projectData.githubLink;
    currentSlide = 0;
    updateCarousel();
    projectModal.style.display = 'flex';
  });
});

if (closeProjectModal) closeProjectModal.addEventListener('click', () => projectModal.style.display = 'none');

function updateCarousel() {
  if (!carouselContainer) return;
  carouselContainer.scrollTo({ left: currentSlide * carouselContainer.offsetWidth, behavior: 'smooth' });
  carouselDots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
}
if (carouselPrev) carouselPrev.addEventListener('click', () => { if (currentSlide > 0) { currentSlide--; updateCarousel(); } });
if (carouselNext) carouselNext.addEventListener('click', () => { if (currentSlide < 2) { currentSlide++; updateCarousel(); } });
carouselDots.forEach(dot => dot.addEventListener('click', () => { currentSlide = Number(dot.dataset.index); updateCarousel(); }));

// close modals by clicking outside
window.addEventListener('click', (e) => {
  if (e.target === certificateModal) certificateModal.style.display = 'none';
  if (e.target === projectModal) projectModal.style.display = 'none';
});
