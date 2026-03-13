const links = document.querySelectorAll("nav a");

links.forEach(link=>{
    link.addEventListener("click", function(e){
        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            e.preventDefault();
            target.scrollIntoView({
                behavior:"smooth"
            });
        }
    });
});

const galleryImages = document.querySelectorAll(".gallery-img");
const modalImage = document.getElementById("modalImage");

galleryImages.forEach(img => {
  img.addEventListener("click", () => {
    modalImage.src = img.src;
  });
});


const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
toggleBtn.textContent="☀️";
}else{
toggleBtn.textContent="🌙";
}

});
const slides = document.querySelectorAll(".hero-slide");
let index = 0;

function changeSlide(){
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}

setInterval(changeSlide, 5000);
