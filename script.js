function navbarToggle () {
   const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
        // Add a slight animation effect
        if(!menu.classList.contains('hidden')) {
            menu.style.animation = "slideDown 0.3s ease-out forwards";
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
        });
    });
}

function heroSwiper () {
        var swiper = new Swiper(".normalSwiper", {
        loop: true,
        grabCursor: true,
        autoplay: {
            delay: 3000,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
    });
}


function wahtsaapSection () {
    document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = this.querySelector('input[type="text"]').value;
    const phone = this.querySelector('input[type="tel"]').value;
    const department = this.querySelector('select').value;
    const message = this.querySelector('textarea').value;

    const whatsappMessage =
`New Booking Request:%0A
Name: ${name}%0A
Phone: ${phone}%0A
Department: ${department}%0A
Message: ${message}`;

    const whatsappURL = `https://wa.me/918978463848?text=${whatsappMessage}`;

    window.open(whatsappURL, "_blank");
});
}
















heroSwiper();
navbarToggle();
wahtsaapSection();