// =============================================
// Grocery Store Application - JavaScript
// =============================================

// =============================================
// Data Storage (Using localStorage for persistence)
// =============================================

// Initialize grocery products
function initializeProducts() {
    if (!localStorage.getItem('products')) {
        const products = [
            { id: 'GRO001', name: 'Fresh Apples', price: 150, unit: 'per kg', category: 'Fruits', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=200&fit=crop' },
            { id: 'GRO002', name: 'Organic Bananas', price: 60, unit: 'per dozen', category: 'Fruits', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=200&fit=crop' },
            { id: 'GRO003', name: 'Fresh Tomatoes', price: 40, unit: 'per kg', category: 'Vegetables', image: 'https://images.unsplash.com/photo-1546470427-227c7369a968?w=300&h=200&fit=crop' },
            { id: 'GRO004', name: 'Organic Spinach', price: 30, unit: 'per bunch', category: 'Vegetables', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=200&fit=crop' },
            { id: 'GRO005', name: 'Full Cream Milk', price: 65, unit: 'per litre', category: 'Dairy', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=200&fit=crop' },
            { id: 'GRO006', name: 'Fresh Paneer', price: 320, unit: 'per kg', category: 'Dairy', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=200&fit=crop' },
            { id: 'GRO007', name: 'Basmati Rice', price: 180, unit: 'per kg', category: 'Grains', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=200&fit=crop' },
            { id: 'GRO008', name: 'Whole Wheat Atta', price: 55, unit: 'per kg', category: 'Grains', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=200&fit=crop' },
            { id: 'GRO009', name: 'Fresh Oranges', price: 120, unit: 'per kg', category: 'Fruits', image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=300&h=200&fit=crop' },
            { id: 'GRO010', name: 'Green Capsicum', price: 80, unit: 'per kg', category: 'Vegetables', image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300&h=200&fit=crop' },
            { id: 'GRO011', name: 'Fresh Curd', price: 45, unit: 'per 500g', category: 'Dairy', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=200&fit=crop' },
            { id: 'GRO012', name: 'Toor Dal', price: 140, unit: 'per kg', category: 'Grains', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300&h=200&fit=crop' }
        ];
        localStorage.setItem('products', JSON.stringify(products));
    }
}

// Initialize cart if not exists
function initializeCart() {
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
}

// Initialize transactions
function initializeTransactions() {
    if (!localStorage.getItem('transactions')) {
        localStorage.setItem('transactions', JSON.stringify([]));
    }
}

// Initialize users storage
function initializeUsers() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
}

// Initialize all data
function initializeApp() {
    initializeProducts();
    initializeCart();
    initializeTransactions();
    initializeUsers();
}

// =============================================
// Utility Functions
// =============================================

function getProducts() {
    return JSON.parse(localStorage.getItem('products')) || [];
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function getTransactions() {
    return JSON.parse(localStorage.getItem('transactions')) || [];
}

function saveTransaction(transaction) {
    const transactions = getTransactions();
    transactions.push(transaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

function saveUser(user) {
    const users = getUsers();
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
}

function updateUser(updatedUser) {
    const users = getUsers();
    const index = users.findIndex(u => u.customerId === updatedUser.customerId);
    if (index !== -1) {
        users[index] = updatedUser;
        localStorage.setItem('users', JSON.stringify(users));
    }
}

function getCurrentUser() {
    const userId = localStorage.getItem('currentUser');
    if (!userId) return null;
    const users = getUsers();
    return users.find(u => u.customerId === userId) || null;
}

function setCurrentUser(customerId) {
    localStorage.setItem('currentUser', customerId);
}

function isLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

function logout() {
    localStorage.removeItem('currentUser');
    saveCart([]);
    window.location.href = 'home.html';
}

function showToast(message, type = 'success') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'error' : type === 'warning' ? 'warning' : ''}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function generateCustomerId() {
    return 'CUST' + Date.now().toString().slice(-6) + Math.random().toString(36).substr(2, 3).toUpperCase();
}

function generateTransactionId() {
    return 'TXN' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
}

function formatCurrency(amount) {
    return '₹' + amount.toLocaleString('en-IN');
}

// =============================================
// Validation Functions
// =============================================

const Validators = {
    // Email validation
    isValidEmail: function(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    // Phone validation (10 digits, Indian format)
    isValidPhone: function(phone) {
        const phoneRegex = /^[6-9]\d{9}$/;
        return phoneRegex.test(phone);
    },

    // Password validation (min 8 chars, at least 1 uppercase, 1 lowercase, 1 number)
    isValidPassword: function(password) {
        const minLength = password.length >= 8;
        const hasUppercase = /[A-Z]/.test(password);
        const hasLowercase = /[a-z]/.test(password);
        const hasNumber = /\d/.test(password);
        return minLength && hasUppercase && hasLowercase && hasNumber;
    },

    // Password strength checker
    getPasswordStrength: function(password) {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        if (strength <= 2) return 'weak';
        if (strength <= 4) return 'medium';
        return 'strong';
    },

    // Name validation (letters and spaces only, min 2 chars)
    isValidName: function(name) {
        const nameRegex = /^[a-zA-Z\s]{2,50}$/;
        return nameRegex.test(name.trim());
    },

    // Pincode validation (6 digits)
    isValidPincode: function(pincode) {
        const pincodeRegex = /^\d{6}$/;
        return pincodeRegex.test(pincode);
    },

    // Address validation (min 10 chars)
    isValidAddress: function(address) {
        return address.trim().length >= 10;
    },

    // Date of birth validation (must be in past, user must be at least 13 years old)
    isValidDOB: function(dob) {
        if (!dob) return true; // Optional field
        const birthDate = new Date(dob);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            return age - 1 >= 13;
        }
        return age >= 13 && birthDate < today;
    },

    // Check if email already exists
    isEmailTaken: function(email, excludeCustomerId = null) {
        const users = getUsers();
        return users.some(u => u.email.toLowerCase() === email.toLowerCase() && u.customerId !== excludeCustomerId);
    }
};

// Show field error
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorDiv = document.getElementById(fieldId + 'Error');
    
    if (field) {
        field.classList.add('error');
    }
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.classList.add('show');
    }
}

// Clear field error
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorDiv = document.getElementById(fieldId + 'Error');
    
    if (field) {
        field.classList.remove('error');
    }
    if (errorDiv) {
        errorDiv.textContent = '';
        errorDiv.classList.remove('show');
    }
}

// Clear all errors
function clearAllErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
        el.classList.remove('show');
    });
    document.querySelectorAll('input.error, select.error').forEach(el => {
        el.classList.remove('error');
    });
}

// =============================================
// Authentication Functions
// =============================================

function validateRegistrationForm() {
    let isValid = true;
    clearAllErrors();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value.trim();
    const pincode = document.getElementById('pincode').value.trim();
    const dob = document.getElementById('dateOfBirth').value;

    // First Name validation
    if (!firstName) {
        showFieldError('firstName', 'First name is required');
        isValid = false;
    } else if (!Validators.isValidName(firstName)) {
        showFieldError('firstName', 'Enter a valid first name (letters only, 2-50 chars)');
        isValid = false;
    }

    // Last Name validation
    if (!lastName) {
        showFieldError('lastName', 'Last name is required');
        isValid = false;
    } else if (!Validators.isValidName(lastName)) {
        showFieldError('lastName', 'Enter a valid last name (letters only, 2-50 chars)');
        isValid = false;
    }

    // Email validation
    if (!email) {
        showFieldError('email', 'Email is required');
        isValid = false;
    } else if (!Validators.isValidEmail(email)) {
        showFieldError('email', 'Enter a valid email address');
        isValid = false;
    } else if (Validators.isEmailTaken(email)) {
        showFieldError('email', 'This email is already registered');
        isValid = false;
    }

    // Phone validation
    if (!phone) {
        showFieldError('phone', 'Phone number is required');
        isValid = false;
    } else if (!Validators.isValidPhone(phone)) {
        showFieldError('phone', 'Enter a valid 10-digit Indian mobile number');
        isValid = false;
    }

    // Password validation
    if (!password) {
        showFieldError('password', 'Password is required');
        isValid = false;
    } else if (!Validators.isValidPassword(password)) {
        showFieldError('password', 'Password must be 8+ chars with uppercase, lowercase, and number');
        isValid = false;
    }

    // Confirm Password validation
    if (!confirmPassword) {
        showFieldError('confirmPassword', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showFieldError('confirmPassword', 'Passwords do not match');
        isValid = false;
    }

    // Address validation
    if (!address) {
        showFieldError('address', 'Address is required');
        isValid = false;
    } else if (!Validators.isValidAddress(address)) {
        showFieldError('address', 'Address must be at least 10 characters');
        isValid = false;
    }

    // City validation
    if (!city) {
        showFieldError('city', 'City is required');
        isValid = false;
    } else if (!Validators.isValidName(city)) {
        showFieldError('city', 'Enter a valid city name');
        isValid = false;
    }

    // State validation
    if (!state) {
        showFieldError('state', 'State is required');
        isValid = false;
    } else if (!Validators.isValidName(state)) {
        showFieldError('state', 'Enter a valid state name');
        isValid = false;
    }

    // Pincode validation
    if (!pincode) {
        showFieldError('pincode', 'Pincode is required');
        isValid = false;
    } else if (!Validators.isValidPincode(pincode)) {
        showFieldError('pincode', 'Enter a valid 6-digit pincode');
        isValid = false;
    }

    // DOB validation (optional but if provided must be valid)
    if (dob && !Validators.isValidDOB(dob)) {
        showFieldError('dateOfBirth', 'You must be at least 13 years old');
        isValid = false;
    }

    return isValid;
}

function registerUser(event) {
    event.preventDefault();

    if (!validateRegistrationForm()) {
        showToast('Please fix the errors in the form', 'error');
        return;
    }

    const newUser = {
        customerId: generateCustomerId(),
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim().toLowerCase(),
        phone: document.getElementById('phone').value.trim(),
        password: document.getElementById('password').value,
        address: document.getElementById('address').value.trim(),
        city: document.getElementById('city').value.trim(),
        state: document.getElementById('state').value.trim(),
        pincode: document.getElementById('pincode').value.trim(),
        gender: document.getElementById('gender').value,
        dateOfBirth: document.getElementById('dateOfBirth').value,
        createdAt: new Date().toISOString()
    };

    saveUser(newUser);
    showToast('Registration successful! Please login.');
    
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
}

function validateLoginForm() {
    let isValid = true;
    clearAllErrors();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!email) {
        showFieldError('loginEmail', 'Email is required');
        isValid = false;
    } else if (!Validators.isValidEmail(email)) {
        showFieldError('loginEmail', 'Enter a valid email address');
        isValid = false;
    }

    if (!password) {
        showFieldError('loginPassword', 'Password is required');
        isValid = false;
    }

    return isValid;
}

function loginUser(event) {
    event.preventDefault();

    if (!validateLoginForm()) {
        return;
    }

    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email && u.password === password);

    if (user) {
        setCurrentUser(user.customerId);
        showToast('Login successful! Welcome back, ' + user.firstName);
        
        setTimeout(() => {
            window.location.href = 'home.html';
        }, 1000);
    } else {
        showFieldError('loginPassword', 'Invalid email or password');
        showToast('Invalid email or password', 'error');
    }
}

// Password strength indicator
function updatePasswordStrength() {
    const password = document.getElementById('password').value;
    const strengthFill = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.strength-text');

    if (!strengthFill || !strengthText) return;

    if (password.length === 0) {
        strengthFill.className = 'strength-fill';
        strengthFill.style.width = '0';
        strengthText.textContent = '';
        return;
    }

    const strength = Validators.getPasswordStrength(password);
    strengthFill.className = 'strength-fill ' + strength;

    const messages = {
        weak: 'Weak - Add uppercase, lowercase, numbers',
        medium: 'Medium - Consider adding special characters',
        strong: 'Strong password!'
    };
    strengthText.textContent = messages[strength];
}

// =============================================
// Profile Page Functions
// =============================================

function loadProfilePage() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    // Populate form fields
    document.getElementById('customerId').value = user.customerId;
    document.getElementById('firstName').value = user.firstName;
    document.getElementById('lastName').value = user.lastName;
    document.getElementById('email').value = user.email;
    document.getElementById('phone').value = user.phone;
    document.getElementById('address').value = user.address;
    document.getElementById('city').value = user.city;
    document.getElementById('state').value = user.state;
    document.getElementById('pincode').value = user.pincode;
    document.getElementById('gender').value = user.gender || 'Male';
    document.getElementById('dateOfBirth').value = user.dateOfBirth || '';

    // Update customer name display
    document.getElementById('customerName').textContent = `${user.firstName} ${user.lastName}`;
}

function enableProfileEdit() {
    const inputs = document.querySelectorAll('.profile-details input:not(#customerId):not(#email), .profile-details select');
    inputs.forEach(input => {
        input.disabled = false;
    });
    
    document.getElementById('updateBtn').style.display = 'none';
    document.getElementById('saveBtn').style.display = 'inline-block';
    document.getElementById('cancelBtn').style.display = 'inline-block';
    
    showToast('You can now edit your profile');
}

function cancelProfileEdit() {
    loadProfilePage();
    
    const inputs = document.querySelectorAll('.profile-details input:not(#customerId), .profile-details select');
    inputs.forEach(input => {
        input.disabled = true;
    });

    document.getElementById('updateBtn').style.display = 'inline-block';
    document.getElementById('saveBtn').style.display = 'none';
    document.getElementById('cancelBtn').style.display = 'none';
    
    clearAllErrors();
    showToast('Changes cancelled');
}

function validateProfileForm() {
    let isValid = true;
    clearAllErrors();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value.trim();
    const pincode = document.getElementById('pincode').value.trim();
    const dob = document.getElementById('dateOfBirth').value;

    if (!firstName || !Validators.isValidName(firstName)) {
        showFieldError('firstName', 'Enter a valid first name');
        isValid = false;
    }

    if (!lastName || !Validators.isValidName(lastName)) {
        showFieldError('lastName', 'Enter a valid last name');
        isValid = false;
    }

    if (!phone || !Validators.isValidPhone(phone)) {
        showFieldError('phone', 'Enter a valid 10-digit mobile number');
        isValid = false;
    }

    if (!address || !Validators.isValidAddress(address)) {
        showFieldError('address', 'Address must be at least 10 characters');
        isValid = false;
    }

    if (!city || !Validators.isValidName(city)) {
        showFieldError('city', 'Enter a valid city name');
        isValid = false;
    }

    if (!state || !Validators.isValidName(state)) {
        showFieldError('state', 'Enter a valid state name');
        isValid = false;
    }

    if (!pincode || !Validators.isValidPincode(pincode)) {
        showFieldError('pincode', 'Enter a valid 6-digit pincode');
        isValid = false;
    }

    if (dob && !Validators.isValidDOB(dob)) {
        showFieldError('dateOfBirth', 'You must be at least 13 years old');
        isValid = false;
    }

    return isValid;
}

function saveProfile() {
    if (!validateProfileForm()) {
        showToast('Please fix the errors before saving', 'error');
        return;
    }

    const user = getCurrentUser();
    
    const updatedUser = {
        ...user,
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        address: document.getElementById('address').value.trim(),
        city: document.getElementById('city').value.trim(),
        state: document.getElementById('state').value.trim(),
        pincode: document.getElementById('pincode').value.trim(),
        gender: document.getElementById('gender').value,
        dateOfBirth: document.getElementById('dateOfBirth').value
    };

    updateUser(updatedUser);

    // Disable inputs
    const inputs = document.querySelectorAll('.profile-details input:not(#customerId), .profile-details select');
    inputs.forEach(input => {
        input.disabled = true;
    });

    document.getElementById('updateBtn').style.display = 'inline-block';
    document.getElementById('saveBtn').style.display = 'none';
    document.getElementById('cancelBtn').style.display = 'none';

    // Update customer name display
    document.getElementById('customerName').textContent = `${updatedUser.firstName} ${updatedUser.lastName}`;

    showToast('Profile updated successfully!');
    updateNavbar();
}

// =============================================
// Cart Page Functions
// =============================================

function loadCartPage() {
    const cart = getCart();
    const cartContainer = document.getElementById('cartContainer');
    
    if (!cart || cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <a href="home.html">View Products</a>
            </div>
        `;
        return;
    }

    let cartItemsHTML = '';
    let totalAmount = 0;
    let summaryItemsHTML = '';

    cart.forEach((item, index) => {
        cartItemsHTML += `
            <div class="cart-item" data-index="${index}">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100x100/40916c/fff?text=Grocery'">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p class="price">${formatCurrency(item.price)}</p>
                    <p class="unit">${item.unit}</p>
                    <p class="product-id">Product ID: ${item.id}</p>
                </div>
                <button class="delete-btn" onclick="removeFromCart(${index})">Delete</button>
            </div>
        `;

        summaryItemsHTML += `
            <div class="summary-item">
                <span>${item.name}</span>
                <span>${formatCurrency(item.price)}</span>
            </div>
        `;

        totalAmount += item.price;
    });

    const checkoutDisabled = !isLoggedIn();
    
    cartContainer.innerHTML = `
        <div class="cart-layout">
            <div class="cart-items">
                <h2>Cart Items (${cart.length})</h2>
                ${cartItemsHTML}
            </div>
            <div class="cart-summary">
                <h2>Summary</h2>
                ${summaryItemsHTML}
                <div class="summary-total">
                    <span>Total Amount</span>
                    <span>${formatCurrency(totalAmount)}</span>
                </div>
                <button class="checkout-btn" onclick="goToCheckout()" ${checkoutDisabled ? 'disabled' : ''}>
                    ${checkoutDisabled ? 'Login to Checkout' : 'Checkout'}
                </button>
                ${checkoutDisabled ? '<p style="text-align:center;color:#666;font-size:14px;margin-top:10px;">Please <a href="login.html" style="color:#2d6a4f;">login</a> to proceed</p>' : ''}
            </div>
        </div>
    `;
}

function addToCart(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        showToast('Product not found', 'error');
        return;
    }

    const cart = getCart();
    cart.push(product);
    saveCart(cart);
    
    showToast(`${product.name} added to cart!`);
    updateCartCount();
}

function removeFromCart(index) {
    const cart = getCart();
    const removedItem = cart[index];
    cart.splice(index, 1);
    saveCart(cart);
    
    showToast(`${removedItem.name} removed from cart`);
    loadCartPage();
    updateCartCount();
}

function goToCheckout() {
    if (!isLoggedIn()) {
        showLoginRequiredOverlay();
        return;
    }
    window.location.href = 'transaction.html';
}

function updateCartCount() {
    const cart = getCart();
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = cart.length;
    });
}

// =============================================
// Transaction Page Functions
// =============================================

function loadTransactionPage() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return;
    }

    const cart = getCart();
    
    if (!cart || cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    // Calculate pricing
    let totalProductPrice = 0;
    cart.forEach(item => {
        totalProductPrice += item.price;
    });

    const discount = Math.round(totalProductPrice * 0.05); // 5% discount
    const gst = Math.round(totalProductPrice * 0.05); // 5% GST
    const deliveryCharge = totalProductPrice > 500 ? 0 : 40;
    const extraCharges = gst + deliveryCharge;
    const orderTotal = totalProductPrice - discount + extraCharges;

    // Update pricing display
    document.getElementById('totalProductPrice').textContent = formatCurrency(totalProductPrice);
    document.getElementById('totalDiscount').textContent = '- ' + formatCurrency(discount);
    document.getElementById('extraCharges').textContent = formatCurrency(extraCharges);
    document.getElementById('orderTotal').textContent = formatCurrency(orderTotal);

    // Store for later use
    window.transactionData = {
        totalProductPrice,
        discount,
        extraCharges,
        orderTotal,
        cart
    };

    // Setup payment option selection
    setupPaymentOptions();
}

function setupPaymentOptions() {
    const paymentOptions = document.querySelectorAll('.payment-option');
    
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            this.querySelector('input[type="radio"]').checked = true;
            
            // Clear payment error
            const paymentError = document.getElementById('paymentError');
            if (paymentError) {
                paymentError.classList.remove('show');
            }
        });
    });
}

function validateTransaction() {
    const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked');
    
    if (!selectedPayment) {
        const paymentError = document.getElementById('paymentError');
        if (paymentError) {
            paymentError.textContent = 'Please select a payment method';
            paymentError.classList.add('show');
        }
        showToast('Please select a payment method', 'error');
        return false;
    }

    return true;
}

function proceedToBuy() {
    if (!isLoggedIn()) {
        showLoginRequiredOverlay();
        return;
    }

    if (!validateTransaction()) {
        return;
    }

    const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked');
    const user = getCurrentUser();
    const cart = getCart();
    
    // Generate transaction
    const transaction = {
        transactionId: generateTransactionId(),
        customerId: user.customerId,
        productIds: cart.map(item => item.id),
        totalAmount: window.transactionData.orderTotal,
        noOfItems: cart.length,
        paymentMethod: selectedPayment.value,
        timestamp: new Date().toISOString()
    };

    // Save transaction
    saveTransaction(transaction);

    // Clear cart
    saveCart([]);
    updateCartCount();

    // Show invoice
    displayInvoice(transaction);
}

function displayInvoice(transaction) {
    const invoiceSection = document.getElementById('invoiceSection');
    
    document.getElementById('invoiceTransactionId').textContent = transaction.transactionId;
    document.getElementById('invoiceCustomerId').textContent = transaction.customerId;
    document.getElementById('invoiceProductIds').textContent = transaction.productIds.join(', ');
    document.getElementById('invoiceTotalAmount').textContent = formatCurrency(transaction.totalAmount);
    document.getElementById('invoiceNoOfItems').textContent = transaction.noOfItems;
    
    invoiceSection.classList.add('show');

    // Hide proceed button
    document.getElementById('proceedBtn').style.display = 'none';

    // Scroll to invoice
    invoiceSection.scrollIntoView({ behavior: 'smooth' });

    showToast('Transaction completed successfully!');
}

// =============================================
// Home Page Functions
// =============================================

let currentCategory = 'All';

function loadHomePage() {
    const products = getProducts();
    renderProducts(products);
    setupCategoryFilter();
}

function renderProducts(products) {
    const productsContainer = document.getElementById('productsGrid');
    
    if (!productsContainer) return;

    const filteredProducts = currentCategory === 'All' 
        ? products 
        : products.filter(p => p.category === currentCategory);

    let productsHTML = '';
    
    filteredProducts.forEach(product => {
        productsHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200/40916c/fff?text=Grocery'">
                <div class="product-info">
                    <span class="category-tag">${product.category}</span>
                    <h3>${product.name}</h3>
                    <p class="price">${formatCurrency(product.price)}</p>
                    <p class="unit">${product.unit}</p>
                    <button class="add-to-cart-btn" onclick="addToCart('${product.id}')">Add to Cart</button>
                </div>
            </div>
        `;
    });

    productsContainer.innerHTML = productsHTML || '<p style="text-align:center;color:#666;grid-column:1/-1;">No products found in this category.</p>';
}

function setupCategoryFilter() {
    const categoryContainer = document.querySelector('.category-filter');
    if (!categoryContainer) return;

    const products = getProducts();
    const categories = ['All', ...new Set(products.map(p => p.category))];

    categoryContainer.innerHTML = categories.map(cat => `
        <button class="category-btn ${cat === 'All' ? 'active' : ''}" onclick="filterByCategory('${cat}')">${cat}</button>
    `).join('');
}

function filterByCategory(category) {
    currentCategory = category;
    
    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.toggle('active', btn.textContent === category);
    });

    renderProducts(getProducts());
}

// =============================================
// Login Required Overlay
// =============================================

function showLoginRequiredOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'login-required';
    overlay.innerHTML = `
        <div class="login-required-content">
            <h2>Login Required</h2>
            <p>Please login or register to continue with your order.</p>
            <div class="btn-group">
                <a href="login.html" class="btn btn-primary">Login</a>
                <a href="register.html" class="btn btn-success">Register</a>
            </div>
            <p style="margin-top:15px;font-size:12px;color:#999;cursor:pointer;" onclick="this.parentElement.parentElement.remove()">Cancel</p>
        </div>
    `;
    document.body.appendChild(overlay);
}

// =============================================
// Navbar Functions
// =============================================

function updateNavbar() {
    const user = getCurrentUser();
    const authLinksContainer = document.querySelector('.auth-links');
    
    if (!authLinksContainer) return;

    if (user) {
        authLinksContainer.innerHTML = `
            <span class="user-greeting">Hi, ${user.firstName}</span>
            <button class="logout-btn" onclick="logout()">Logout</button>
        `;
    } else {
        authLinksContainer.innerHTML = `
            <a href="login.html" class="login-btn">Login</a>
            <a href="register.html" class="register-btn">Register</a>
        `;
    }
}

// =============================================
// Initialize on Page Load
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    updateCartCount();
    updateNavbar();
    
    // Determine which page we're on and load appropriate content
    const path = window.location.pathname;
    
    if (path.includes('profile.html')) {
        loadProfilePage();
    } else if (path.includes('cart.html')) {
        loadCartPage();
    } else if (path.includes('transaction.html')) {
        loadTransactionPage();
    } else if (path.includes('register.html')) {
        // Setup registration form
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', registerUser);
        }
        const passwordInput = document.getElementById('password');
        if (passwordInput) {
            passwordInput.addEventListener('input', updatePasswordStrength);
        }
    } else if (path.includes('login.html')) {
        // Setup login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', loginUser);
        }
    } else if (path.includes('home.html') || path.endsWith('/') || path.includes('index.html')) {
        loadHomePage();
    }
});
