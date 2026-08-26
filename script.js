/* ========================================
   BIRTHDAY WEBSITE - JAVASCRIPT
   Easy to edit in VS Code
======================================== */

// Current slide number
let currentSlide = 1;

// Total number of slides
const totalSlides = 4;

// Get commonly used elements
const girlNameInput = document.getElementById('girlName');
const preview = document.getElementById('preview');
const memoryName = document.getElementById('memoryName');
const photoName = document.getElementById('photoName');
const letterName = document.getElementById('letterName');
const dots = document.querySelectorAll('.dot');


/* ========================================
   BUTTON EVENTS
======================================== */

document.getElementById('startBtn').addEventListener('click', () => {
    showSlide(2);
});

document.getElementById('continueBtn').addEventListener('click', () => {
    goToPhotos();
});

document.getElementById('letterBtn').addEventListener('click', () => {
    showSlide(4);
});

document.getElementById('celebrateBtn').addEventListener('click', () => {
    celebrate();
});

// Update the name preview while typing
girlNameInput.addEventListener('input', updateBirthdayName);

// Allow Enter key to continue after entering a name
girlNameInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        goToPhotos();
    }
});


/* ========================================
   CHANGE SLIDE
======================================== */

function showSlide(nextSlideNumber) {
    // Stop if the slide number is invalid
    if (nextSlideNumber < 1 || nextSlideNumber > totalSlides) {
        return;
    }

    // Stop if we are already on this slide
    if (nextSlideNumber === currentSlide) {
        return;
    }

    const currentSlideElement = document.getElementById(
        `slide${currentSlide}`
    );

    const nextSlideElement = document.getElementById(
        `slide${nextSlideNumber}`
    );

    // Animate the current slide out
    currentSlideElement.classList.add('exit');
    currentSlideElement.classList.remove('active');

    // Remove the exit class after animation
    setTimeout(() => {
        currentSlideElement.classList.remove('exit');
    }, 850);

    // Show the next slide
    nextSlideElement.classList.add('active');

    // Save the current slide number
    currentSlide = nextSlideNumber;

    // Update progress dots
    updateProgress();

    // Small celebration when the birthday letter opens
    if (currentSlide === 4) {
        celebrate(35);
    }
}


/* ========================================
   UPDATE PROGRESS DOTS
======================================== */

function updateProgress() {
    dots.forEach((dot, index) => {
        const isCurrentSlide = index === currentSlide - 1;

        dot.classList.toggle('active', isCurrentSlide);
    });
}


/* ========================================
   UPDATE BIRTHDAY GIRL NAME
======================================== */

function updateBirthdayName() {
    const name = girlNameInput.value.trim();

    // Remove error styling once the user starts typing
    if (name !== '') {
        girlNameInput.classList.remove('error');
    }

    // Default preview when the name is empty
    if (name === '') {
        preview.textContent = 'The surprise is waiting for her ✨';
        memoryName.textContent = 'For our Birthday Girl';
        photoName.textContent = 'her';
        letterName.textContent = 'Birthday Girl';
        return;
    }

    // Personalise the preview and later slides
    preview.innerHTML = `This surprise is specially for <strong>${escapeHtml(name)}</strong> 🎂✨`;
    memoryName.textContent = `For ${name}`;
    photoName.textContent = name;
    letterName.textContent = name;
}


/* ========================================
   NAME VALIDATION
   Name is REQUIRED before Slide 3
======================================== */

function goToPhotos() {
    const name = girlNameInput.value.trim();

    // Do not allow moving forward without a name
    if (name === '') {
        girlNameInput.focus();
        girlNameInput.classList.add('error');
        preview.textContent = 'Please enter the birthday girl’s name to continue ✨';
        return;
    }

    updateBirthdayName();
    showSlide(3);
}


/* ========================================
   SAFE HTML TEXT
======================================== */

function escapeHtml(text) {
    return text.replace(/[&<>'"]/g, (character) => {
        const characters = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        };

        return characters[character];
    });
}


/* ========================================
   CONFETTI CELEBRATION
======================================== */

function celebrate(numberOfPieces = 100) {
    const colors = [
        '#ff4f87',
        '#8d5cff',
        '#ffc857',
        '#58c8c2',
        '#ff8f6b'
    ];

    for (let i = 0; i < numberOfPieces; i++) {
        const confetti = document.createElement('i');

        confetti.className = 'confetti';
        confetti.style.left = `${Math.random() * 100}vw`;
        confetti.style.setProperty(
            '--x',
            `${Math.random() * 220 - 110}px`
        );
        confetti.style.animationDuration = `${2.5 + Math.random() * 2}s`;
        confetti.style.animationDelay = `${Math.random() * 0.5}s`;
        confetti.style.background = colors[
            Math.floor(Math.random() * colors.length)
        ];

        document.body.appendChild(confetti);

        // Remove the confetti after the animation
        setTimeout(() => {
            confetti.remove();
        }, 5200);
    }
}
