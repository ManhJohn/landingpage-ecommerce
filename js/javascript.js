/**
 * image slide change
 */
let heroImgs = document.querySelectorAll('.hero__img');
let dots = document.querySelectorAll('.dot');
let imgIndex = 0;
let heroLen = heroImgs.length;

heroImgs[imgIndex].style.display = 'block';
dots[imgIndex].style.background = 'black';
setInterval(updateHeroIndex, 3000);

function updateHeroIndex() {
  displayHeroImg();

  if (imgIndex < heroLen - 1) {
    imgIndex++;
  } else {
    imgIndex = 0;
  }
}

function displayHeroImg() {
  heroImgs[imgIndex].style.display = 'block';
  dots[imgIndex].style.background = 'black';

  for (let i = 0; i < heroLen; i++) {
    if (i != imgIndex) {
      heroImgs[i].style.display = 'none';
      dots[i].style.background = 'white';
    }
  }
}

/**
 * show sidebar
 */
let menuBtn = document.querySelector('.menuBtn');
let sidebar = document.querySelector('.sidebar');

menuBtn.onclick = function() {
  sidebar.classList.toggle('sidebar-display');
}

document.addEventListener('mouseup', function(e) {  
  if (!sidebar.contains(e.target)) {
      sidebar.classList.remove('sidebar-display');
  }
});