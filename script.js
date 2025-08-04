// Interactive functionality for Responsive Card Gallery

document.addEventListener('DOMContentLoaded', function() {
    
    // Get all cards
    const cards = document.querySelectorAll('.custom-card');
    
    // Add click event listeners to cards
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on footer items
            if (!e.target.closest('.card-footer-item')) {
                this.classList.add('loading');
                setTimeout(() => {
                    this.classList.remove('loading');
                    showCardDetails(this);
                }, 300);
            }
        });
        
        // Add keyboard navigation
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        // Make cards focusable
        card.setAttribute('tabindex', '0');
    });
    
    // Add like functionality
    const likeButtons = document.querySelectorAll('.card-footer-item');
    likeButtons.forEach(button => {
        if (button.textContent.includes('Like')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                toggleLike(this);
            });
        }
    });
    
    // Add share functionality
    likeButtons.forEach(button => {
        if (button.textContent.includes('Share')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                shareCard(this);
            });
        }
    });
    
    // Add save functionality
    likeButtons.forEach(button => {
        if (button.textContent.includes('Save')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                saveCard(this);
            });
        }
    });
    
    // Add smooth scrolling for navigation
    const navbarLinks = document.querySelectorAll('.navbar-item');
    navbarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Add intersection observer for animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards
    cards.forEach(card => {
        observer.observe(card);
    });
    
    // Add responsive image loading
    const images = document.querySelectorAll('.card-image img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.parentElement.classList.add('loaded');
        });
        
        img.addEventListener('error', function() {
            this.src = 'https://via.placeholder.com/400x300/f0f0f0/999999?text=Image+Not+Found';
        });
    });
});

// Function to show card details
function showCardDetails(card) {
    const title = card.querySelector('.title').textContent;
    const content = card.querySelector('.content p').textContent;
    
    // Create modal or notification
    const notification = document.createElement('div');
    notification.className = 'notification is-info is-light';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1000;
        max-width: 300px;
        animation: slideIn 0.3s ease-out;
    `;
    
    notification.innerHTML = `
        <button class="delete" onclick="this.parentElement.remove()"></button>
        <strong>${title}</strong><br>
        ${content.substring(0, 100)}${content.length > 100 ? '...' : ''}
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Function to toggle like
function toggleLike(button) {
    const icon = button.querySelector('i');
    const isLiked = button.classList.contains('liked');
    
    if (isLiked) {
        button.classList.remove('liked');
        icon.className = 'fas fa-heart mr-2';
        button.style.color = '#7a7a7a';
    } else {
        button.classList.add('liked');
        icon.className = 'fas fa-heart mr-2';
        button.style.color = '#ff3860';
        
        // Add animation
        icon.style.animation = 'heartBeat 0.6s ease-in-out';
        setTimeout(() => {
            icon.style.animation = '';
        }, 600);
    }
}

// Function to share card
function shareCard(button) {
    const card = button.closest('.custom-card');
    const title = card.querySelector('.title').textContent;
    const content = card.querySelector('.content p').textContent;
    
    if (navigator.share) {
        navigator.share({
            title: title,
            text: content,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const shareText = `${title}: ${content}`;
        if (navigator.clipboard) {
            navigator.clipboard.writeText(shareText).then(() => {
                showNotification('Content copied to clipboard!', 'is-success');
            });
        } else {
            showNotification('Sharing not supported in this browser', 'is-warning');
        }
    }
}

// Function to save card
function saveCard(button) {
    const card = button.closest('.custom-card');
    const title = card.querySelector('.title').textContent;
    
    // Simulate saving to localStorage
    const savedCards = JSON.parse(localStorage.getItem('savedCards') || '[]');
    const cardData = {
        title: title,
        timestamp: new Date().toISOString(),
        id: Date.now()
    };
    
    if (!savedCards.find(card => card.title === title)) {
        savedCards.push(cardData);
        localStorage.setItem('savedCards', JSON.stringify(savedCards));
        
        // Visual feedback
        const icon = button.querySelector('i');
        icon.className = 'fas fa-check mr-2';
        button.style.color = '#48c774';
        
        showNotification('Card saved successfully!', 'is-success');
        
        setTimeout(() => {
            icon.className = 'fas fa-bookmark mr-2';
            button.style.color = '#7a7a7a';
        }, 2000);
    } else {
        showNotification('Card already saved!', 'is-warning');
    }
}

// Function to show notifications
function showNotification(message, type = 'is-info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type} is-light`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1000;
        max-width: 300px;
        animation: slideIn 0.3s ease-out;
    `;
    
    notification.innerHTML = `
        <button class="delete" onclick="this.parentElement.remove()"></button>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes heartBeat {
        0% { transform: scale(1); }
        14% { transform: scale(1.3); }
        28% { transform: scale(1); }
        42% { transform: scale(1.3); }
        70% { transform: scale(1); }
    }
    
    .custom-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    
    .card-image {
        position: relative;
    }
    
    .card-image::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: #f0f0f0;
        z-index: 1;
    }
    
    .card-image.loaded::before {
        display: none;
    }
    
    .card-image img {
        position: relative;
        z-index: 2;
    }
`;

document.head.appendChild(style);

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + S to save all visible cards
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        const visibleCards = document.querySelectorAll('.custom-card');
        visibleCards.forEach(card => {
            const saveButton = card.querySelector('.card-footer-item:last-child');
            if (saveButton) {
                saveCard(saveButton);
            }
        });
    }
    
    // Escape to close notifications
    if (e.key === 'Escape') {
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notification => notification.remove());
    }
});

// Add touch support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up - could be used for additional functionality
            console.log('Swipe up detected');
        } else {
            // Swipe down - could be used for additional functionality
            console.log('Swipe down detected');
        }
    }
} 