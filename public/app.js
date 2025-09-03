let slideBtnLeft = document.getElementById("slide-btn-left");
let slideBtnRight = document.getElementById("slide-btn-right");
let imgItem = document.querySelectorAll(".image-item");

console.log(imgItem.length - 1);

let startSlider = 0;
let endSlider = (imgItem.length - 1) * 100;

// Function to show next image
function nextImage() {
    if (startSlider >= -endSlider + 100) {
        startSlider -= 100;
    } else {
        // Reset to first image when reaching the end
        startSlider = 0;
    }
    imgItem.forEach(element => {
        element.style.transform = `translateX(${startSlider}%)`;
    });
}

// Function to show previous image
function prevImage() {
    if (startSlider < 0) {
        startSlider += 100;
    } else {
        // Go to last image if at the first
        startSlider = -endSlider;
    }
    imgItem.forEach(element => {
        element.style.transform = `translateX(${startSlider}%)`;
    });
}

// Button click events
slideBtnRight.addEventListener("click", nextImage);
slideBtnLeft.addEventListener("click", prevImage);

// Auto-slide every 5 seconds
setInterval(nextImage, 5000);
