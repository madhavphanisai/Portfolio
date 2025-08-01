// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Section visibility animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Animate skill bars when skills section is visible
      if (entry.target.id === 'skills') {
        animateSkillBars();
      }
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// Animate skill bars
function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-fill');
  skillBars.forEach(bar => {
    const width = bar.getAttribute('data-width');
    setTimeout(() => {
      bar.style.width = width;
    }, 500);
  });
}

// Show message function
function showMessage(text, type) {
  const messageContainer = document.getElementById('messageContainer');
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  messageDiv.textContent = text;

  messageContainer.innerHTML = '';
  messageContainer.appendChild(messageDiv);

  setTimeout(() => {
    messageDiv.classList.add('show');
  }, 100);

  setTimeout(() => {
    messageDiv.classList.remove('show');
    setTimeout(() => {
      if (messageDiv.parentNode) {
        messageDiv.parentNode.removeChild(messageDiv);
      }
    }, 300);
  }, 5000);
}

// Contact form submission with Netlify Forms
document.getElementById('contactForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const submitBtn = document.getElementById('submitBtn');
  const originalText = submitBtn.textContent;

  // Disable button and show loading state
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  // Get form data
  const formData = new FormData(this);

  try {
    // Submit to Netlify
    const response = await fetch('/', {
      method: 'POST',
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData).toString()
    });

    if (response.ok) {
      showMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
      this.reset();
    } else {
      throw new Error('Failed to send message');
    }
  } catch (error) {
    // Fallback: Create mailto link
    const data = Object.fromEntries(formData);
    const subject = encodeURIComponent(data.subject);
    const body = encodeURIComponent(`From: ${data.name} (${data.email})\n\n${data.message}`);
    const mailtoLink = `mailto:phanisaimadhav@gmail.com?subject=${subject}&body=${body}`;

    // Open default email client
    window.location.href = mailtoLink;

    showMessage('Opening your email client... Please send the pre-filled email.', 'success');
    this.reset();
  }

  // Re-enable button
  submitBtn.disabled = false;
  submitBtn.textContent = originalText;
});



// Mobile menu toggle
function toggleMobileMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('active');
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('active');
  });
});

// Add some interactive cursor effects
document.addEventListener('mousemove', (e) => {
  const cursor = document.createElement('div');
  cursor.style.position = 'fixed';
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  cursor.style.width = '4px';
  cursor.style.height = '4px';
  cursor.style.background = 'rgba(0, 255, 255, 0.6)';
  cursor.style.borderRadius = '50%';
  cursor.style.pointerEvents = 'none';
  cursor.style.zIndex = '9999';
  cursor.style.animation = 'fadeOut 1s ease forwards';

  document.body.appendChild(cursor);

  setTimeout(() => {
    cursor.remove();
  }, 1000);
});

// Add fadeOut animation for cursor trails
const style = document.createElement('style');
style.textContent = `
            @keyframes fadeOut {
                0% { opacity: 1; transform: scale(1); }
                100% { opacity: 0; transform: scale(0); }
            }
        `;
document.head.appendChild(style);

// Initialize first section as visible
document.querySelector('#home').classList.add('visible');

// Form validation enhancement
const inputs = document.querySelectorAll('input, textarea');
inputs.forEach(input => {
  input.addEventListener('blur', function () {
    if (this.hasAttribute('required') && !this.value.trim()) {
      this.style.borderColor = '#ff0000';
    } else {
      this.style.borderColor = 'rgba(255, 255, 255, 0.2)';
    }
  });

  input.addEventListener('input', function () {
    if (this.style.borderColor === 'rgb(255, 0, 0)' && this.value.trim()) {
      this.style.borderColor = 'rgba(255, 255, 255, 0.2)';
    }
  });
});

// Email validation
const emailInput = document.getElementById('email');
emailInput.addEventListener('blur', function () {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (this.value && !emailRegex.test(this.value)) {
    this.style.borderColor = '#ff0000';
    showMessage('Please enter a valid email address', 'error');
  }
});

// Character counter for message textarea
const messageTextarea = document.getElementById('message');
const charCounter = document.createElement('div');
charCounter.style.textAlign = 'right';
charCounter.style.fontSize = '0.8rem';
charCounter.style.color = '#cccccc';
charCounter.style.marginTop = '0.5rem';
messageTextarea.parentNode.appendChild(charCounter);

messageTextarea.addEventListener('input', function () {
  const remaining = 500 - this.value.length;
  charCounter.textContent = `${this.value.length}/500 characters`;

  if (remaining < 50) {
    charCounter.style.color = '#ff0000';
  } else {
    charCounter.style.color = '#cccccc';
  }

  if (this.value.length > 500) {
    this.value = this.value.substring(0, 500);
  }
});