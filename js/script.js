// script.js: JavaScript for interactivity

document.addEventListener('DOMContentLoaded', function() {
  /* Carousel of Compliments on Home Page */
  var compliments = [
    "You brighten every room you enter!",
    "Your smile is contagious!",
    "You are the cat’s pajamas!",
    "Pawsitively amazing, that’s you!",
    "You have a heart of gold!",
    "Keep being your incredible self!"
  ];
  var carousel = document.getElementById('carousel');
  if (carousel) {
    var idx = 0;
    carousel.innerText = compliments[idx];
    setInterval(function() {
      idx = (idx + 1) % compliments.length;
      // fade effect
      carousel.style.opacity = 0;
      setTimeout(function() {
        carousel.innerText = compliments[idx];
        carousel.style.opacity = 1;
      }, 500);
    }, 3000);
  }

  /* Motivation Page Quote Generator */
  var quotes = [
    "Stay pawsitive and keep chasing your dreams!",
    "Remember, even the smallest kitten is a fierce lion at heart!",
    "You are purr-fect just the way you are!",
    "Whenever life knocks you down, land on your feet—like a cat!",
    "Be the person your cat thinks you are!",
    "Even on rainy days, you shine brighter than a cat in a sunbeam!"
  ];
  var quoteBtn = document.getElementById('newQuoteBtn');
  var quoteText = document.getElementById('quote');
  if (quoteBtn) {
    quoteBtn.addEventListener('click', function() {
      var randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      quoteText.innerText = randomQuote;
    });
  }

  /* Fun Page Random Compliment Button */
  var complimentsFun = [
    "You are as charming as this friendly kitty!",
    "Keep shining, superstar!",
    "You’re the cat’s meow!",
    "Every day with you is a paw-ty!",
    "You have the sweetest heart!",
    "You make the world a brighter place!"
  ];
  var randomCompBtn = document.getElementById('randomCompBtn');
  var randomCompText = document.getElementById('randomCompText');
  if (randomCompBtn) {
    randomCompBtn.addEventListener('click', function() {
      var comp = complimentsFun[Math.floor(Math.random() * complimentsFun.length)];
      randomCompText.innerText = comp;
    });
  }

  /* Scroll-to-top functionality for footers */
  var toTops = document.querySelectorAll('footer span');
  toTops.forEach(function(span) {
    span.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
});
