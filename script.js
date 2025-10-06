// list of gallery images
const images = ['images/fog.jpg','images/nature.jpg','images/sky.jpg','images/wall.jpg'];
let currentIndex = 0;

// select DOM elements
const galleryImage = document.getElementById('galleryImage');
const downloadBtn = document.getElementById('downloadBtn');

// preload all images so they show instantly
images.forEach(src => {
  const img = new Image();
  img.src = src;
});

// when page loads fade-in first image
galleryImage.onload = () => galleryImage.classList.add('loaded');

// automatically switch images every 4 seconds
setInterval(() => {
  currentIndex = (currentIndex + 1) % images.length;
  galleryImage.classList.remove('loaded'); // fade out

  setTimeout(() => {
    galleryImage.src = images[currentIndex]; // image change
  }, 300); // waiting for fade-out
}, 4000);

//  when image loads add fade-in
galleryImage.addEventListener('load', () => galleryImage.classList.add('loaded'));

// download current image
downloadBtn.addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = galleryImage.src;  //  direct image path
  a.download = `image-${currentIndex+1}.jpg`;
  a.click();
});
