document.addEventListener('DOMContentLoaded', () => {
    const birthdateInput = document.getElementById('birthdate');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultsContainer = document.getElementById('results-container');
    
    const yearsDisplay = document.getElementById('years');
    const monthsDisplay = document.getElementById('months');
    const daysDisplay = document.getElementById('days');
    const totalSecondsDisplay = document.getElementById('total-seconds');
    const countdownDisplay = document.getElementById('countdown');

    let updateInterval;

    calculateBtn.addEventListener('click', () => {
        const birthDate = new Date(birthdateInput.value);
        if (isNaN(birthDate)) return;

        resultsContainer.classList.remove('hidden');
        
        // Initial Calculation
        calculateAge(birthDate);

        // real-time updates for seconds
        if (updateInterval) clearInterval(updateInterval);
        updateInterval = setInterval(() => {
            updateLiveMetrics(birthDate);
        }, 1000);

        // Smooth scroll to results
        resultsContainer.scrollIntoView({ behavior: 'smooth' });
    });

    function calculateAge(birthDate) {
        const now = new Date();
        
        let years = now.getFullYear() - birthDate.getFullYear();
        let months = now.getMonth() - birthDate.getMonth();
        let days = now.getDate() - birthDate.getDate();

        if (days < 0) {
            months -= 1;
            const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += lastMonth.getDate();
        }

        if (months < 0) {
            years -= 1;
            months += 12;
        }

        // Animate numbers
        animateNumber(yearsDisplay, years);
        animateNumber(monthsDisplay, months);
        animateNumber(daysDisplay, days);

        updateNextBirthday(birthDate);
    }

    function updateLiveMetrics(birthDate) {
        const now = new Date();
        const diff = now - birthDate;
        const totalSeconds = Math.floor(diff / 1000);
        
        totalSecondsDisplay.textContent = totalSeconds.toLocaleString();
    }

    function updateNextBirthday(birthDate) {
        const now = new Date();
        let nextBirthday = new Date(now.getFullYear(), birthDate.getMonth(), birthDate.getDate());

        if (now > nextBirthday) {
            nextBirthday.setFullYear(now.getFullYear() + 1);
        }

        const diff = nextBirthday - now;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        countdownDisplay.textContent = `${days}d ${hours}h left`;
    }

    function animateNumber(element, target) {
        let current = 0;
        const duration = 1000;
        const step = target / (duration / 16);
        
        const update = () => {
            current += step;
            if (current >= target) {
                element.textContent = target;
            } else {
                element.textContent = Math.floor(current);
                requestAnimationFrame(update);
            }
        };
        requestAnimationFrame(update);
    }
});
