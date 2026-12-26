/*LIGHTBOX*/

document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".gallery img");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.getElementById("close-lightbox");
    const prevBtn = document.getElementById("prev-photo");
    const nextBtn = document.getElementById("next-photo");
    if (!images.length || !lightbox || !lightboxImg ||
        !closeBtn || !prevBtn || !nextBtn) {
        return;
    }
    let currentIndex = 0;
    let previousFocus = null;

    /*SHOW IMAGE*/
    function showImage(index) {
        currentIndex = (index + images.length) % images.length;
        lightboxImg.src = images[currentIndex].src;
        lightboxImg.alt = images[currentIndex].alt;
    }

   /*OPEN LIGHTBOX*/

    images.forEach(function (image, index) {
        image.setAttribute("tabindex", "0");
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", "Enlarge: " + image.alt);
        function openImage() {
            previousFocus = document.activeElement;
            showImage(index);
            lightbox.hidden = false;
            document.body.style.overflow = "hidden";
            closeBtn.focus();
        }

        image.addEventListener("click", openImage);
        image.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openImage();
            }
        });
    });

   /*NEXT IMAGE*/

    function nextImage() {
        showImage(currentIndex + 1);
    }

/*PREVIOUS IMAGE*/

    function prevImage() {
        showImage(currentIndex - 1);
    }
/*CLOSE LIGHTBOX*/

    function closeLightbox() {
        lightbox.hidden = true;
        document.body.style.overflow = "";
        lightboxImg.removeAttribute("src");
        if (previousFocus) {
            previousFocus.focus();
        }
    }

/*BUTTONS*/

    nextBtn.addEventListener("click", nextImage);
    prevBtn.addEventListener("click", prevImage);
    closeBtn.addEventListener("click", closeLightbox);

/*KEYBOARD*/

    document.addEventListener("keydown", function (event) {
        if (lightbox.hidden) {
            return;
        }

        if (event.key === "ArrowRight") {
            nextImage();
        }

        if (event.key === "ArrowLeft") {
            prevImage();
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "Tab") {
            const controls = [closeBtn, prevBtn, nextBtn];
            const current = controls.indexOf(document.activeElement);
            event.preventDefault();
            let next;

            if (event.shiftKey) {
                next = (current - 1 + controls.length) % controls.length;
            } else {
                next = (current + 1) % controls.length;
            }
            controls[next].focus();
        }
    });

/*CLOSE WHEN CLICKING OUTSIDE IMAGE*/

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
});