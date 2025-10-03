/*============= Scroll Sections Active Link =============*/
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if (top >= offset && top < offset + height) {
      navLinks.forEach(links => {
        links.classList.remove('active');
        document.querySelector('header nav a[href*="' + id + '"]').classList.add('active');
      });
    }
  });
  /*============= Stiky-navbar =============*/
   let header = document.querySelector('header');
header.classList.toggle('sticky', window.scrollY > 100);

};

// Navbar sticky saat scroll
let header = document.querySelector('header');
window.addEventListener('scroll', function () {
  header.classList.toggle('sticky', window.scrollY > 100);
});

// Aktifkan animasi mengetik (Typed.js)
var typed = new Typed(".typing", {
  strings: ["Irsyad Ramdhan", "Web Developer", "Data Analyst"],
  typeSpeed: 100,
  backSpeed: 60,
  loop: true
});

