// Digital Clock Application
// Real-time clock with 12/24 hour format and dark mode

class DigitalClock {
    constructor() {
        this.is24Hour = false; // Start with 12-hour format
        this.clockInterval = null;
        
        this.init();
        this.setupEventListeners();
        this.startClock();
        this.getTimezone();
    }
    
    init() {
        // Get DOM elements
        this.hoursElement = document.getElementById('hours');
        this.minutesElement = document.getElementById('minutes');
        this.secondsElement = document.getElementById('seconds');
        this.ampmElement = document.getElementById('ampm');
        this.dayNameElement = document.getElementById('dayName');
        this.monthNameElement = document.getElementById('monthName');
        this.dayNumberElement = document.getElementById('dayNumber');
        this.yearElement = document.getElementById('year');
        this.weekNumberElement = document.getElementById('weekNumber');
        this.dayOfYearElement = document.getElementById('dayOfYear');
        this.timezoneElement = document.getElementById('timezone');
        this.formatToggleBtn = document.getElementById('formatToggle');
        this.themeToggleBtn = document.getElementById('themeToggle');
        
        // Check for saved theme preference
        this.loadThemePreference();
    }
    
    setupEventListeners() {
        this.formatToggleBtn.addEventListener('click', () => this.toggleFormat());
        this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
    }
    
    startClock() {
        this.updateTime(); // Update immediately
        this.clockInterval = setInterval(() => this.updateTime(), 1000);
    }
    
    updateTime() {
        const now = new Date();
        
        // Update time
        let hours = now.getHours();
        let minutes = now.getMinutes();
        let seconds = now.getSeconds();
        let ampm = '';
        
        if (!this.is24Hour) {
            // 12-hour format
            ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12 || 12; // Convert 0 to 12
        }
        
        // Format with leading zeros
        const formattedHours = hours.toString().padStart(2, '0');
        const formattedMinutes = minutes.toString().padStart(2, '0');
        const formattedSeconds = seconds.toString().padStart(2, '0');
        
        // Update DOM with animation
        this.animateNumberUpdate(this.hoursElement, formattedHours);
        this.animateNumberUpdate(this.minutesElement, formattedMinutes);
        this.animateNumberUpdate(this.secondsElement, formattedSeconds);
        
        if (!this.is24Hour) {
            this.ampmElement.textContent = ampm;
            this.ampmElement.style.display = 'inline';
        } else {
            this.ampmElement.style.display = 'none';
        }
        
        // Update date
        this.updateDate(now);
        
        // Update extra info
        this.updateWeekNumber(now);
        this.updateDayOfYear(now);
    }
    
    updateDate(date) {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                       'July', 'August', 'September', 'October', 'November', 'December'];
        
        this.dayNameElement.textContent = days[date.getDay()];
        this.monthNameElement.textContent = months[date.getMonth()];
        this.dayNumberElement.textContent = date.getDate();
        this.yearElement.textContent = date.getFullYear();
    }
    
    updateWeekNumber(date) {
        // Calculate week number of the year
        const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
        const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
        const weekNumber = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
        this.weekNumberElement.textContent = weekNumber;
    }
    
    updateDayOfYear(date) {
        const start = new Date(date.getFullYear(), 0, 0);
        const diff = date - start;
        const oneDay = 86400000;
        const dayOfYear = Math.floor(diff / oneDay);
        this.dayOfYearElement.textContent = dayOfYear;
    }
    
    getTimezone() {
        try {
            const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
            // Get short timezone name
            const shortTz = timezone.split('/').pop().replace('_', ' ');
            this.timezoneElement.textContent = shortTz;
        } catch (error) {
            this.timezoneElement.textContent = 'Local';
        }
    }
    
    animateNumberUpdate(element, newValue) {
        if (element.textContent !== newValue) {
            element.style.transform = 'scale(1.1)';
            element.style.opacity = '0.7';
            element.textContent = newValue;
            setTimeout(() => {
                element.style.transform = 'scale(1)';
                element.style.opacity = '1';
            }, 150);
        } else {
            element.textContent = newValue;
        }
    }
    
    toggleFormat() {
        this.is24Hour = !this.is24Hour;
        this.formatToggleBtn.textContent = this.is24Hour ? 'Switch to 12-Hour' : 'Switch to 24-Hour';
        this.updateTime(); // Force update with new format
    }
    
    toggleTheme() {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        
        // Save preference to localStorage
        localStorage.setItem('clockTheme', isDarkMode ? 'dark' : 'light');
        
        // Update button icon/text
        this.themeToggleBtn.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
    
    loadThemePreference() {
        const savedTheme = localStorage.getItem('clockTheme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            this.themeToggleBtn.textContent = '☀️ Light Mode';
        } else {
            this.themeToggleBtn.textContent = '🌙 Dark Mode';
        }
    }
}

// Initialize the clock when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new DigitalClock();
});
