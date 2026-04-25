let zoomLevel = 100;

function zoomIn() {
    zoomLevel += 10;
    document.body.style.zoom = zoomLevel + "%";
}

function zoomOut() {
    zoomLevel -= 10;
    document.body.style.zoom = zoomLevel + "%";
}

function resetZoom() {
    zoomLevel = 100;
    document.body.style.zoom = "100%";
}

window.addEventListener("load", function () {
    console.log("Loving Home Hotel Website Loaded Successfully 🐾");
});

let currentSlideIndex = 0;

function runSlideshow() {
    const allSlides = document.querySelectorAll(".slideshow-container .slide");

    if (allSlides.length === 0) return;

    allSlides.forEach(img => {
        img.style.display = "none";
        img.classList.remove("active");
    });

    currentSlideIndex++;
    if (currentSlideIndex > allSlides.length) {
        currentSlideIndex = 1;
    }

    allSlides[currentSlideIndex - 1].style.display = "block";
    allSlides[currentSlideIndex - 1].classList.add("active");

    setTimeout(runSlideshow, 1000);
}

document.addEventListener("DOMContentLoaded", runSlideshow);

function validateForm(event) {
    event.preventDefault();

    const name = document.getElementById("userName").value;
    const email = document.getElementById("userEmail").value;
    const date = document.getElementById("bookDate").value;

    if (name !== "" && email !== "" && date !== "") {
        document.getElementById("bookingForm").style.display = "none";
        document.getElementById("successMessage").style.display = "block";
    } else {
        alert("يرجى تعبئة جميع الحقول المطلوبة");
    }
}

const faqHeaders = document.querySelectorAll(".faq-item h3");

faqHeaders.forEach(header => {
    header.addEventListener("click", () => {
        const parent = header.parentElement;
        parent.classList.toggle("active");

        const isVisible = parent.classList.contains("active");
        console.log(`FAQ Item ${isVisible ? "Opened" : "Closed"}`);
    });
});

const interactiveBoxes = document.querySelectorAll(".package-box, .room-box");

interactiveBoxes.forEach(box => {
    box.addEventListener("mouseenter", () => {
        box.style.transform = "scale(1.05)";
        box.style.transition = "transform 0.3s ease-in-out";
        box.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
    });

    box.addEventListener("mouseleave", () => {
        box.style.transform = "scale(1)";
        box.style.boxShadow = "none";
    });
});