const buttons = document.querySelectorAll('.block-button');
const infoPanel = document.getElementById('infoPanel');
const image = document.getElementById('blockImage');
const message = document.getElementById('message');
const introText = document.getElementById('introText');
const aboutHeading = document.getElementById('aboutHeading');
const blockTitle = document.getElementById('blockTitle');
const card = document.querySelector('.card');
const controls = document.querySelector('.controls');

buttons.forEach(function (button) {
  button.addEventListener('click', function () {
    introText.style.display = 'none';
    aboutHeading.style.display = 'none';
    infoPanel.classList.add('active');
    controls.style.alignItems = 'flex-end';
    controls.style.textAlign = 'left';
    card.style.maxWidth = '1100px';
    image.src = button.getAttribute('data-image');
    image.alt = button.getAttribute('data-title');
    blockTitle.textContent = button.getAttribute('data-title');
    message.textContent = button.getAttribute('data-text');
  });
});
