// ===========================================
// 1. LOADER FUNCTIONALITY
// ===========================================

function hideLoaderNow() {
  var loader = document.getElementById('simplePageLoader');
  if (loader) {
    console.log("Hiding loader...");
    
    loader.classList.add('hide-loader');
    loader.style.opacity = '0';
    loader.style.visibility = 'hidden';
    
    setTimeout(function() {
      loader.style.display = 'none';
      
      setTimeout(function() {
        if (loader && loader.parentNode) {
          loader.parentNode.removeChild(loader);
          console.log("Loader removed from DOM");
        }
      }, 500);
    }, 500);
  }
}

window.addEventListener('load', function() {
  console.log("Page loaded, hiding loader...");
  hideLoaderNow();
});

setTimeout(function() {
  console.log("Safety timeout: Hiding loader...");
  hideLoaderNow();
}, 3000);

document.addEventListener('DOMContentLoaded', function() {
  console.log("DOM ready, will hide loader soon...");
  setTimeout(hideLoaderNow, 1000);
});

// ===========================================
// 2. REGULAR PAGE FUNCTIONALITY
// ===========================================

document.addEventListener('DOMContentLoaded', function() {
  console.log("Setting up page functionality...");
  
  // Mobile navigation toggle
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const navmenu = document.querySelector('#navmenu');
  
  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', function(e) {
      e.preventDefault();
      navmenu.classList.toggle('active');
      this.classList.toggle('bi-list');
      this.classList.toggle('bi-x');
    });
  }

  // Close mobile menu when clicking on a link
  const navLinks = document.querySelectorAll('#navmenu a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navmenu.classList.remove('active');
      if (mobileNavToggle) {
        mobileNavToggle.classList.add('bi-list');
        mobileNavToggle.classList.remove('bi-x');
      }
    });
  });

  // Header scroll effect
  const header = document.getElementById('header');
  const scrollTop = document.getElementById('scroll-top');
  
  function toggleHeaderScroll() {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
      if (scrollTop) scrollTop.classList.add('active');
    } else {
      header.classList.remove('scrolled');
      if (scrollTop) scrollTop.classList.remove('active');
    }
  }

  window.addEventListener('scroll', toggleHeaderScroll);
  toggleHeaderScroll();

  // Smooth scrolling for anchor links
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

  // Initialize AOS (Animate On Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }

  // Portfolio lightbox (if using GLightbox)
  if (typeof GLightbox !== 'undefined') {
    const lightbox = GLightbox({
      selector: '.glightbox'
    });
  }

  // Simple hover effects for buttons
  var buttons = document.querySelectorAll('.btn');
  buttons.forEach(function(btn) {
    btn.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.05)';
    });
    btn.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });
  
  console.log("Page functionality setup complete!");
});

// Back to Top functionality
document.addEventListener('DOMContentLoaded', function() {
  const backToTopBtn = document.getElementById('backToTop');
  
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});

// ===========================================
// 3. CONTACT FORM FUNCTIONALITY (REQUIRED TASK)
// ===========================================

document.addEventListener('DOMContentLoaded', function() {
  console.log("Initializing contact form...");
  
  // Generate random helper tag
  function generateHelperTag() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `FE24-JS-CF-${result}`;
  }

  // Initialize helper tag
  const helperTag = generateHelperTag();
  console.log("Generated helper tag:", helperTag);

  // Form handling
  const contactForm = document.getElementById('contactForm');
  const resultsContainer = document.getElementById('formResults');
  const averageContainer = document.getElementById('averageRating');
  const notificationContainer = document.getElementById('formNotification');
  
  if (contactForm) {
    // Form submission handler
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Collect form data
      const formData = {
        name: document.getElementById('name').value.trim(),
        surname: document.getElementById('surname').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        address: document.getElementById('address').value.trim(),
        rating1: parseFloat(document.getElementById('rating1').value),
        rating2: parseFloat(document.getElementById('rating2').value),
        rating3: parseFloat(document.getElementById('rating3').value),
        helperTag: helperTag
      };

      // Print to console
      console.log("Form data submitted:", formData);

      // Display results
      displayFormResults(formData);
      
      // Calculate and display average
      calculateAndDisplayAverage(formData);
      
      // Show success notification
      showSuccessNotification();
    });
  }

  // Function to display form results
  function displayFormResults(data) {
    if (!resultsContainer) return;
    
    const resultsHTML = `
      <div class="form-results">
        <h4>Submitted Data:</h4>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Surname:</strong> ${data.surname}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone number:</strong> ${data.phone}</p>
        <p><strong>Address:</strong> ${data.address}</p>
        <p><strong>Rating 1:</strong> ${data.rating1}</p>
        <p><strong>Rating 2:</strong> ${data.rating2}</p>
        <p><strong>Rating 3:</strong> ${data.rating3}</p>
        <p><strong>Helper tag:</strong> ${data.helperTag}</p>
      </div>
    `;
    
    resultsContainer.innerHTML = resultsHTML;
    resultsContainer.style.display = 'block';
  }

  // Function to calculate and display average
  function calculateAndDisplayAverage(data) {
    if (!averageContainer) return;
    
    const average = ((data.rating1 + data.rating2 + data.rating3) / 3).toFixed(1);
    
    // Determine color based on average
    let colorClass = '';
    if (average >= 0 && average < 4) {
      colorClass = 'rating-red';
    } else if (average >= 4 && average < 7) {
      colorClass = 'rating-orange';
    } else if (average >= 7 && average <= 10) {
      colorClass = 'rating-green';
    }
    
    averageContainer.innerHTML = `
      <div class="average-rating">
        <h4>Average Rating:</h4>
        <p class="${colorClass}"><strong>${data.name} ${data.surname}: ${average}</strong></p>
      </div>
    `;
    averageContainer.style.display = 'block';
  }

  // Function to show success notification
  function showSuccessNotification() {
    if (!notificationContainer) return;
    
    notificationContainer.innerHTML = `
      <div class="alert alert-success alert-dismissible fade show" role="alert">
        <i class="bi bi-check-circle me-2"></i>
        Form submitted successfully!
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
      const alert = notificationContainer.querySelector('.alert');
      if (alert) {
        alert.classList.remove('show');
        setTimeout(() => {
          notificationContainer.innerHTML = '';
        }, 150);
      }
    }, 5000);
  }
});

// ===========================================
// 4. OPTIONAL TASK: REAL-TIME VALIDATION
// ===========================================

document.addEventListener('DOMContentLoaded', function() {
  // Phone number input - SIMPLE VERSION
  const phoneInput = document.getElementById('phone');
  if (phoneInput) {
    // Add placeholder text for guidance
    phoneInput.placeholder = "e.g., +37064906375";
    
    phoneInput.addEventListener('input', function(e) {
      // Allow user to type freely
      validateForm();
    });
  }
  
  // Real-time validation
  const nameInput = document.getElementById('name');
  const surnameInput = document.getElementById('surname');
  const emailInput = document.getElementById('email');
  const addressInput = document.getElementById('address');
  const ratingInputs = [
    document.getElementById('rating1'),
    document.getElementById('rating2'),
    document.getElementById('rating3')
  ];
  
  // Rating color update based on value
  function updateRatingColor(input, valueDisplay) {
    if (!input || !valueDisplay) return;
    
    const value = parseInt(input.value);
    
    // Remove all color classes
    valueDisplay.classList.remove('rating-red', 'rating-orange', 'rating-green');
    
    // Add appropriate color class
    if (value >= 1 && value < 4) {
      valueDisplay.classList.add('rating-red');
    } else if (value >= 4 && value < 7) {
      valueDisplay.classList.add('rating-orange');
    } else if (value >= 7 && value <= 10) {
      valueDisplay.classList.add('rating-green');
    }
  }
  
  // SIMPLE VALIDATION FUNCTIONS
  
  function validateName(input) {
    const value = input.value.trim();
    
    if (!value) {
      input.classList.add('is-invalid');
      return false;
    }
    
    // Simple check: at least 2 characters
    if (value.length < 2) {
      input.classList.add('is-invalid');
      return false;
    }
    
    input.classList.remove('is-invalid');
    return true;
  }
  
  function validateEmail(input) {
    const value = input.value.trim();
    
    if (!value) {
      input.classList.add('is-invalid');
      return false;
    }
    
    // Simple email check: has @ and .
    if (!value.includes('@') || !value.includes('.')) {
      input.classList.add('is-invalid');
      return false;
    }
    
    input.classList.remove('is-invalid');
    return true;
  }
  
  function validatePhone(input) {
    const value = input.value.trim();
    
    if (!value) {
      input.classList.add('is-invalid');
      return false;
    }
    
    // Remove all non-digits
    const digitsOnly = value.replace(/\D/g, '');
    
    // Simple check: must have at least 9 digits total
    // +370 (3 digits) + 6 more digits = minimum 9 digits
    if (digitsOnly.length < 9) {
      input.classList.add('is-invalid');
      return false;
    }
    
    // Optional: check if starts with 370 (Lithuanian country code)
    if (!digitsOnly.startsWith('370')) {
      // If user typed +370, it will be removed by replace(/\D/g, '')
      // So we check if digits start with 370
      input.classList.add('is-invalid');
      return false;
    }
    
    input.classList.remove('is-invalid');
    return true;
  }
  
  function validateAddress(input) {
    const value = input.value.trim();
    
    if (!value || value.length < 5) {
      input.classList.add('is-invalid');
      return false;
    }
    
    input.classList.remove('is-invalid');
    return true;
  }
  
  function validateRating(input) {
    const value = parseFloat(input.value);
    return !isNaN(value) && value >= 1 && value <= 10;
  }
  
  // Add validation events
  if (nameInput) {
    nameInput.addEventListener('input', function() {
      validateName(this);
      validateForm();
    });
  }
  
  if (surnameInput) {
    surnameInput.addEventListener('input', function() {
      validateName(this);
      validateForm();
    });
  }
  
  if (emailInput) {
    emailInput.addEventListener('input', function() {
      validateEmail(this);
      validateForm();
    });
  }
  
  if (phoneInput) {
    phoneInput.addEventListener('input', function() {
      validatePhone(this);
      validateForm();
    });
  }
  
  if (addressInput) {
    addressInput.addEventListener('input', function() {
      validateAddress(this);
      validateForm();
    });
  }
  
  // Rating value displays with color updates
  ratingInputs.forEach((input, index) => {
    if (input) {
      const valueDisplay = document.getElementById(`rating${index + 1}Value`);
      
      // Initialize color
      if (valueDisplay) {
        updateRatingColor(input, valueDisplay);
      }
      
      input.addEventListener('input', function() {
        if (valueDisplay) {
          valueDisplay.textContent = this.value;
          updateRatingColor(input, valueDisplay);
        }
        validateForm();
      });
    }
  });
  
  // Form validation function
  function validateForm() {
    const submitBtn = document.getElementById('submitBtn');
    if (!submitBtn) return;
    
    const isNameValid = nameInput ? validateName(nameInput) : false;
    const isSurnameValid = surnameInput ? validateName(surnameInput) : false;
    const isEmailValid = emailInput ? validateEmail(emailInput) : false;
    const isPhoneValid = phoneInput ? validatePhone(phoneInput) : false;
    const isAddressValid = addressInput ? validateAddress(addressInput) : false;
    const areRatingsValid = ratingInputs.every(input => input && validateRating(input));
    
    const isFormValid = isNameValid && isSurnameValid && isEmailValid && 
                       isPhoneValid && isAddressValid && areRatingsValid;
    
    submitBtn.disabled = !isFormValid;
    
    return isFormValid;
  }
  
  // Initialize form validation
  validateForm();
});

// ===========================================
// 5. EMERGENCY FIX - HIDE LOADER
// ===========================================

(function emergencyHide() {
  console.log("Emergency hide function running...");
  
  var checkLoader = setInterval(function() {
    var loader = document.getElementById('simplePageLoader');
    if (loader) {
      loader.style.cssText = 'opacity: 0 !important; visibility: hidden !important; display: none !important;';
      
      setTimeout(function() {
        if (loader.parentNode) {
          loader.parentNode.removeChild(loader);
        }
        clearInterval(checkLoader);
      }, 100);
    }
  }, 100);
  
  setTimeout(function() {
    clearInterval(checkLoader);
  }, 5000);
})();