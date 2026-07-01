// NAVBAR

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {

  if(window.scrollY > 50){

    navbar.classList.add('scrolled');

  } else {

    navbar.classList.remove('scrolled');

  }

});

// MOBILE MENU

const hamburger = document.getElementById('hamburger');

const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {

  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');

});

// GSAP

gsap.registerPlugin(ScrollTrigger);

// HERO ANIMATION

gsap.from('.hero h1', {

  y:100,
  opacity:0,
  duration:1.2

});

gsap.from('.hero-text', {

  y:50,
  opacity:0,
  duration:1,
  delay:0.3

});

gsap.from('.hero-buttons', {

  y:50,
  opacity:0,
  duration:1,
  delay:0.5

});

// SERVICE CARDS

gsap.utils.toArray('.service-card').forEach(card => {

  gsap.from(card, {

    scrollTrigger:{
      trigger:card,
      start:'top 85%'
    },

    y:80,
    opacity:0,
    duration:1

  });

});

// PARALLAX IMAGES

gsap.utils.toArray('.parallax-image img').forEach(image => {

  gsap.to(image, {

    y:80,

    ease:'none',

    scrollTrigger:{
      trigger:image,
      scrub:true
    }

  });

});

// FADE UP

gsap.utils.toArray('.project, .why-card, .process-item').forEach(item => {

  gsap.from(item, {

    scrollTrigger:{
      trigger:item,
      start:'top 85%'
    },

    y:80,
    opacity:0,
    duration:1

  });

});


// FORM SUCCESS MESSAGE

const form = document.querySelector('.contact-form');

const status = document.querySelector('.form-status');

const button = form.querySelector('button');

if(form){
  form.addEventListener('submit', async (e) => {

  e.preventDefault();

  const formData = new FormData(form);

  const object = {};

formData.forEach((value, key) => {

  if(object[key]){

    object[key] += `, ${value}`;

  } else {

    object[key] = value;

  }

});

  const json = JSON.stringify(object);

  try{

    // RESET STATUS

    status.innerHTML = '';

    status.style.opacity = '0';

    status.style.transform = 'translateY(10px)';

    // BUTTON LOADING STATE

    button.disabled = true;

    button.innerHTML = `
    <span class="spinner"></span>
    Sending...
    `;

    // SEND FORM

    const response = await fetch(
      'https://api.web3forms.com/submit',
      {
        method:'POST',

        headers:{
          'Content-Type':'application/json',
          'Accept':'application/json'
        },

        body:json
      }
    );

    const result = await response.json();

    // SUCCESS

    if(result.success){

  status.innerHTML =
  'Inquiry sent successfully.';

  status.style.color = '#D4B43C';

  status.style.opacity = '1';

  status.style.transform = 'translateY(0)';

  button.innerHTML = '✓ Sent';

  form.reset();

} else {

  status.innerHTML =
  'Something went wrong.';

  status.style.color = '#ff6b6b';

  status.style.opacity = '1';

  status.style.transform = 'translateY(0)';

  button.innerHTML = 'Send Inquiry';

}

  } catch(error){

    status.innerHTML =

    'Submission failed.';

    status.style.color = '#ff6b6b';

    status.style.opacity = '1';

    status.style.transform = 'translateY(0)';

  } finally {

  setTimeout(() => {

    button.disabled = false;

    button.innerHTML = 'Send Inquiry';

  }, 1200);

}

  });
}

document.querySelectorAll('.nav-menu a').forEach(link => {

  link.addEventListener('click', () => {

    navMenu.classList.remove('active');
    hamburger.classList.remove('active');

  });

});