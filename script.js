// Loading Screen
window.addEventListener('load', function() {
    setTimeout(function() {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.style.animation = 'fadeOut 0.5s ease-out';
        setTimeout(function() {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2500); // Restore to 2.5 seconds as before
});

// Smooth Scrolling
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.scrollIntoView({ behavior: 'smooth' });
}

// Navigation Highlighting
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
});

// BMI Calculator
document.getElementById('bmi-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const height = parseFloat(document.getElementById('height').value) / 100;
    const weight = parseFloat(document.getElementById('weight').value);
    const gender = document.getElementById('gender').value;

    if (height > 0 && weight > 0) {
        const bmi = (weight / (height * height)).toFixed(1);
        let category = '';
        let recommendation = '';

        if (bmi < 18.5) {
            category = 'Underweight';
            recommendation = 'Consider gaining some weight through a balanced diet and strength training.';
        } else if (bmi >= 18.5 && bmi < 25) {
            category = 'Normal weight';
            recommendation = 'Great job! Maintain your healthy lifestyle.';
        } else if (bmi >= 25 && bmi < 30) {
            category = 'Overweight';
            recommendation = 'Consider losing some weight through diet and exercise.';
        } else {
            category = 'Obese';
            recommendation = 'Consult a healthcare professional for weight management advice.';
        }

        document.getElementById('bmi-value').textContent = bmi;
        document.getElementById('bmi-category').textContent = category;
        document.getElementById('bmi-recommendation').textContent = recommendation;
        document.getElementById('bmi-result').style.display = 'block';
    }
});

// Nutrition Requirement Calculator
document.getElementById('nr-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const age = parseInt(document.getElementById('age').value);
    const weight = parseFloat(document.getElementById('nr-weight').value);
    const height = parseFloat(document.getElementById('nr-height').value);
    const activity = document.getElementById('activity').value;

    if (age > 0 && weight > 0 && height > 0) {
        // BMR calculation using Mifflin-St Jeor Equation (simplified)
        const bmr = 10 * weight + 6.25 * height - 5 * age + 5; // Assuming male for simplicity

        let activityMultiplier = 1.2;
        switch (activity) {
            case 'light':
                activityMultiplier = 1.375;
                break;
            case 'moderate':
                activityMultiplier = 1.55;
                break;
            case 'active':
                activityMultiplier = 1.725;
                break;
            case 'extra':
                activityMultiplier = 1.9;
                break;
        }

        const tdee = Math.round(bmr * activityMultiplier);

        let suggestion = '';
        if (tdee < 2000) {
            suggestion = 'Focus on building muscle with a calorie surplus.';
        } else if (tdee >= 2000 && tdee < 2500) {
            suggestion = 'Maintain your current weight with balanced nutrition.';
        } else {
            suggestion = 'Focus on fat loss with a moderate calorie deficit.';
        }

        document.getElementById('calorie-value').textContent = tdee;
        document.getElementById('nr-suggestion').textContent = suggestion;
        document.getElementById('nr-result').style.display = 'block';
    }
});

// Goal Selection
document.querySelectorAll('.goal-card').forEach(card => {
    card.addEventListener('click', function() {
        const goal = this.getAttribute('data-goal');
        document.getElementById('goal').value = goal;
        scrollToSection('contact');
    });
});

// Transformation Modal
const modal = document.getElementById('transformation-modal');
const modalTitle = document.getElementById('modal-title');
const modalGallery = document.getElementById('modal-gallery');
const closeModal = document.querySelector('.close-modal');

document.querySelectorAll('.transformation-card').forEach(card => {
    card.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        modalTitle.textContent = category + ' Transformations';

        // Clear previous content
        modalGallery.innerHTML = '';

        // read comma-separated YouTube IDs from data attribute
        const ids = (this.getAttribute('data-video-ids') || '').split(',').map(s => s.trim()).filter(Boolean);
        if (ids.length === 0) {
            // fallback: show a placeholder image
            const img = document.createElement('img');
            img.src = 'https://via.placeholder.com/400x200?text=No+Videos+Available';
            modalGallery.appendChild(img);
        } else {
            // create an iframe for each video id (limit to 3)
            ids.slice(0,3).forEach(id => {
                const iframe = document.createElement('iframe');
                iframe.src = `https://www.youtube.com/embed/${id}?rel=0&autoplay=1`;
                iframe.width = '100%';
                iframe.height = '250';
                iframe.frameBorder = '0';
                iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
                iframe.allowFullscreen = true;
                iframe.style.borderRadius = '10px';
                modalGallery.appendChild(iframe);
            });
        }

        modal.style.display = 'block';
    });
});

closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
    // Pause all videos when closing modal
    // remove all iframes/videos to stop playback
    modalGallery.innerHTML = '';
});

window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
        // remove all iframes/videos to stop playback
        modalGallery.innerHTML = '';
    }
});

// Contact Form
document.getElementById('whatsapp-btn').addEventListener('click', function() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const age = document.getElementById('contact-age').value;
    const gender = document.getElementById('contact-gender').value;
    const goal = document.getElementById('goal').value;
    const branch = document.getElementById('branch').value;
    const message = document.getElementById('message').value;

    if (name && phone && age && gender && goal && branch) {
        const whatsappMessage = `Name: ${name}%0APhone: ${phone}%0AAge: ${age}%0AGender: ${gender}%0AGoal: ${goal}%0ABranch: ${branch}%0AMessage: ${message}`;
        const whatsappUrl = `https://wa.me/918666376318?text=${whatsappMessage}`;
        window.open(whatsappUrl, '_blank');
    } else {
        alert('Please fill in all required fields.');
    }
});

document.getElementById('email-btn').addEventListener('click', function() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const age = document.getElementById('contact-age').value;
    const gender = document.getElementById('contact-gender').value;
    const goal = document.getElementById('goal').value;
    const branch = document.getElementById('branch').value;
    const message = document.getElementById('message').value;

    if (name && phone && age && gender && goal && branch) {
        const emailSubject = 'Light Weight Fitness Inquiry';
        const emailBody = `Name: ${name}%0APhone: ${phone}%0AAge: ${age}%0AGender: ${gender}%0AGoal: ${goal}%0ABranch: ${branch}%0AMessage: ${message}`;
        const emailUrl = `mailto:raoldharma47@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${emailBody}`;
        window.location.href = emailUrl;
    } else {
        alert('Please fill in all required fields.');
    }
});

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.8s ease-out forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// Hero Scroll Indicator
document.querySelector('.scroll-indicator').addEventListener('click', function() {
    scrollToSection('branches');
});

// Navigation Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const sectionId = this.getAttribute('data-section');
        scrollToSection(sectionId);
    });
});