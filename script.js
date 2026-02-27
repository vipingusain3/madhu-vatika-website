const galleryImages = document.querySelectorAll('.gallery-img');
console.log('galleryImage-',galleryImages);
const modalImage = document.getElementById('modalImage');

galleryImages.forEach(img => {
  img.addEventListener('click', () => {
    console.log('img.src-',img.src);
    modalImage.src = img.src; // show clicked image in modal
  });
});

const navbar = document.querySelector('nav.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('navbar-scrolled'); // ADD class when scrolled down
  } else {
    navbar.classList.remove('navbar-scrolled'); // REMOVE class when at top
  }
});

// -------------------------
// MOBILE MENU FIX: background + auto-collapse
// -------------------------

const navbarCollapse = document.querySelector('#mainNavbar');
const navLinks = document.querySelectorAll('#mainNavbar .nav-link');
const navbarToggler = document.querySelector('.navbar-toggler');

// Function to update navbar background
function updateNavbarBackground() {
  if (window.scrollY > 50 || navbarCollapse.classList.contains('show')) {
    navbar.classList.add('navbar-scrolled');
  } else {
    navbar.classList.remove('navbar-scrolled');
  }
}

// Toggler click: immediately set background
navbarToggler.addEventListener('click', () => {
  if (!navbarCollapse.classList.contains('show')) {
    // Menu is about to open
    navbar.classList.add('navbar-scrolled');
  } else {
    // Menu is about to close
    if (window.scrollY <= 50) {
      navbar.classList.remove('navbar-scrolled');
    }
  }
});

// Auto-collapse menu when a link is clicked (mobile)
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navbarCollapse.classList.contains('show')) {
      const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) 
                         || new bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  });
});