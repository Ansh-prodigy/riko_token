// Ultra Premium Riko Token System - Fixed JavaScript with Debug Logging
console.log('🚀 Ultra Premium Riko Token System - Initializing...');

// Application State
let appState = {
    isLoggedIn: false,
    currentView: 'dashboard',
    tokenPool: 62000,
    initialTokenPool: 63000,
    currentDate: new Date(),
    systemStartDate: new Date('2025-08-31'),
    systemEndDate: new Date('2025-10-31'),
    
    // Enhanced tracking
    lastLoginDate: null,
    lastAutoAwardDate: null,
    loginStreak: 0,
    
    // Day tracking arrays
    adminLoginDays: [],
    autoDistributionDays: [],
    manualAwardDays: [],
    
    // Award history
    awardHistory: [
        {
            id: 1,
            date: new Date(),
            action: 'System Initialization',
            recipient: 'System',
            amount: 0,
            type: 'system',
            notes: 'Ultra-premium Riko Token System initialized'
        }
    ],
    
    // Enhanced team with 6 members
    teamMembers: [
        {
            id: 1,
            name: "Ansh Agnihotri",
            email: "ansh.patswaptech@gmail.com",
            role: "Machine Software Development Intern",
            avatar: "AA",
            accentColor: "#00FFFF",
            tokensEarned: 0,
            totalAwarded: 0,
            recentAwards: []
        },
        {
            id: 2,
            name: "Muskan",
            email: "muskan.patswap@gmail.com", 
            role: "Machine Software Development Intern",
            avatar: "M",
            accentColor: "#FF00FF",
            tokensEarned: 0,
            totalAwarded: 0,
            recentAwards: []
        },
        {
            id: 3,
            name: "Tushar",
            email: "tushar.patswap@gmail.com",
            role: "ML Software Engineer", 
            avatar: "T",
            accentColor: "#FFD700",
            tokensEarned: 0,
            totalAwarded: 0,
            recentAwards: []
        },
        {
            id: 4,
            name: "Yash",
            email: "yash.patswap@gmail.com",
            role: "ML Software Engineer",
            avatar: "Y", 
            accentColor: "#00FF41",
            tokensEarned: 0,
            totalAwarded: 0,
            recentAwards: []
        },
        {
            id: 5,
            name: "Vikramjeet",
            email: "vikramjeet.patswap@gmail.com",
            role: "ML Software Engineer",
            avatar: "V",
            accentColor: "#FF4500",
            tokensEarned: 0,
            totalAwarded: 0,
            recentAwards: []
        },
        {
            id: 6,
            name: "Harsh", 
            email: "harsh.patswap@gmail.com",
            role: "ML Software Engineer",
            avatar: "H",
            accentColor: "#9D4EDD",
            tokensEarned: 0,
            totalAwarded: 0,
            recentAwards: []
        }
    ],
    
    settings: {
        animations: true,
        soundEffects: true,
        theme: 'ultra-premium'
    },
    
    calendarDate: new Date()
};

// Global variables
let updateTimer = null;
let particleAnimations = [];
let currentConfirmCallback = null;

// Initialize system when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎯 DOM loaded, starting ultra-premium initialization...');
    
    // Add a small delay to ensure all elements are properly loaded
    setTimeout(() => {
        initializeSystem();
    }, 500);
});

function initializeSystem() {
    console.log('✨ Starting ultra-premium system initialization...');

    try {
        // Clear any existing notifications first
        clearAllNotifications();

        setupInitialState();
        createParticleEffect();
        setupAllEventListeners();
        startSystemTimers();

        console.log('🎉 Ultra-premium system initialization complete');

    } catch (error) {
        console.error('❌ System initialization failed:', error);
        alert('System initialization failed. Please refresh the page.');
    }
}

function setupInitialState() {
    const loginPage = document.getElementById('loginPage');
    const mainApp = document.getElementById('mainApp');
    
    if (loginPage) {
        loginPage.style.display = 'flex';
        loginPage.classList.remove('hidden');
    }
    
    if (mainApp) {
        mainApp.style.display = 'none';
        mainApp.classList.add('hidden');
    }
    
    console.log('🎨 Initial state configured with premium effects');
}

function createParticleEffect() {
    const particleLayer = document.getElementById('particleLayer');
    if (!particleLayer) return;
    
    // Create initial particles
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createParticle();
        }, i * 300);
    }
    
    // Continue creating particles
    setInterval(createParticle, 2000);
}

function createParticle() {
    const particleLayer = document.getElementById('particleLayer');
    if (!particleLayer) return;
    
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random positioning and color
    const colors = ['#00FFFF', '#FF00FF', '#FFD700', '#00FF41', '#FF4500'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    particle.style.left = Math.random() * 100 + '%';
    particle.style.backgroundColor = color;
    particle.style.boxShadow = `0 0 10px ${color}`;
    particle.style.animationDuration = (8 + Math.random() * 8) + 's';
    particle.style.animationDelay = Math.random() * 2 + 's';
    
    particleLayer.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 16000);
}

function setupAllEventListeners() {
    console.log('🎛️ Setting up premium event listeners...');
    
    // LOGIN SYSTEM - Completely rewritten with extensive debugging
    setupLoginListeners();
    
    // NAVIGATION
    setupNavigationListeners();
    
    // AWARD SYSTEM
    setupAwardListeners();
    
    // CALENDAR
    setupCalendarListeners();
    
    // MODAL HANDLERS
    setupModalListeners();
    
    console.log('✅ All premium event listeners configured');
}

function setupLoginListeners() {
    console.log('🔐 Setting up login listeners with debug mode...');
    
    // Wait for elements to be fully loaded
    setTimeout(() => {
        const loginForm = document.getElementById('loginForm');
        const usernameField = document.getElementById('username');
        const passwordField = document.getElementById('password');
        const loginButton = document.querySelector('#loginForm .btn-premium');
        
        console.log('🔍 Login elements check:');
        console.log('- Form:', !!loginForm);
        console.log('- Username field:', !!usernameField);
        console.log('- Password field:', !!passwordField);
        console.log('- Login button:', !!loginButton);
        
        if (!loginForm || !usernameField || !passwordField || !loginButton) {
            console.error('❌ Critical login elements missing!');
            alert('Login form elements are missing. Please refresh the page.');
            return;
        }
        
        // Remove any existing event listeners by cloning elements
        const newLoginButton = loginButton.cloneNode(true);
        loginButton.parentNode.replaceChild(newLoginButton, loginButton);
        
        const newForm = loginForm.cloneNode(true);
        loginForm.parentNode.replaceChild(newForm, loginForm);
        
        // Get fresh references
        const freshForm = document.getElementById('loginForm');
        const freshUsernameField = document.getElementById('username');
        const freshPasswordField = document.getElementById('password');
        const freshLoginButton = document.querySelector('#loginForm .btn-premium');
        
        // Primary form submission handler with extensive logging
        freshForm.addEventListener('submit', function(e) {
            console.log('📝 Form submit event triggered');
            e.preventDefault();
            e.stopPropagation();
            
            const username = freshUsernameField.value;
            const password = freshPasswordField.value;
            console.log('Form submit - Username:', `"${username}"`);
            console.log('Form submit - Password:', `"${password}"`);
            console.log('Form submit - Username length:', username.length);
            console.log('Form submit - Password length:', password.length);
            
            attemptLogin(username, password);
            return false;
        });
        
        // Button click handler with extensive logging
        freshLoginButton.addEventListener('click', function(e) {
            console.log('🖱️ Login button clicked');
            e.preventDefault();
            e.stopPropagation();
            
            const username = freshUsernameField.value;
            const password = freshPasswordField.value;
            console.log('Button click - Username:', `"${username}"`);
            console.log('Button click - Password:', `"${password}"`);
            console.log('Button click - Username length:', username.length);
            console.log('Button click - Password length:', password.length);
            
            attemptLogin(username, password);
            return false;
        });
        
        // Enter key handlers for inputs with logging
        [freshUsernameField, freshPasswordField].forEach((field, index) => {
            field.addEventListener('keydown', function(e) {
                if (e.key === 'Enter') {
                    console.log(`⌨️ Enter key pressed in ${index === 0 ? 'username' : 'password'} field`);
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const username = freshUsernameField.value;
                    const password = freshPasswordField.value;
                    console.log('Enter key - Username:', `"${username}"`);
                    console.log('Enter key - Password:', `"${password}"`);
                    
                    attemptLogin(username, password);
                    return false;
                }
            });
            
            // Add premium input effects
            field.addEventListener('focus', function() {
                this.parentNode.classList.add('focused');
                addInputGlow(this);
            });
            
            field.addEventListener('blur', function() {
                this.parentNode.classList.remove('focused');
                removeInputGlow(this);
            });
        });
        
        console.log('✅ Premium login listeners configured successfully with debug logging');
    }, 100);
}

function attemptLogin(username, password) {
    console.log('🔑 attemptLogin called with:');
    console.log('- Raw username:', username);
    console.log('- Raw password:', password);
    console.log('- Username type:', typeof username);
    console.log('- Password type:', typeof password);
    
    // Simple validation without trim to avoid issues
    if (!username || username.length === 0) {
        console.log('❌ Username validation failed');
        showNotification('Please enter username', 'Missing Username', 'error');
        return;
    }
    
    if (!password || password.length === 0) {
        console.log('❌ Password validation failed');
        showNotification('Please enter password', 'Missing Password', 'error');
        return;
    }
    
    console.log('✅ Basic validation passed');
    
    // Get the login button for loading state
    const submitBtn = document.querySelector('#loginForm .btn-premium');
    const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
    
    // Add loading state
    if (submitBtn && btnText) {
        submitBtn.style.opacity = '0.7';
        submitBtn.style.pointerEvents = 'none';
        btnText.textContent = 'AUTHENTICATING...';
        console.log('🔄 Login button set to loading state');
    }
    
    // Check credentials with exact string comparison
    console.log('🔍 Checking credentials...');
    console.log('Username check:', username === 'admin');
    console.log('Password check:', password === 'admin123');
    console.log('Username length:', username.length);
    console.log('Password length:', password.length);
    console.log('Username chars:', Array.from(username).map(c => c.charCodeAt(0)));
    console.log('Password chars:', Array.from(password).map(c => c.charCodeAt(0)));

    // Trim whitespace and check again
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();
    console.log('Trimmed username:', `"${trimmedUsername}"`);
    console.log('Trimmed password:', `"${trimmedPassword}"`);

    // Simulate authentication delay for premium feel
    setTimeout(() => {
        if (trimmedUsername === 'admin' && trimmedPassword === 'admin123') {
            console.log('✅ Credentials verified - SUCCESS!');
            performSuccessfulLogin();
        } else {
            console.log('❌ Credentials invalid');
            console.log('Expected: admin / admin123');
            console.log('Received:', `"${trimmedUsername}" / "${trimmedPassword}"`);

            showNotification('Invalid credentials. Use: admin / admin123', 'Access Denied', 'error');

            // Reset button
            if (submitBtn && btnText) {
                submitBtn.style.opacity = '1';
                submitBtn.style.pointerEvents = 'auto';
                btnText.textContent = 'LOGIN';
                console.log('🔄 Login button reset from loading state');
            }
        }
    }, 800);
}

function performSuccessfulLogin() {
    console.log('🚀 performSuccessfulLogin started');
    
    // Update application state
    appState.isLoggedIn = true;
    appState.lastLoginDate = new Date();
    
    // Record login for today
    const today = formatDate(new Date());
    if (!appState.adminLoginDays.includes(today)) {
        appState.adminLoginDays.push(today);
    }
    
    console.log('🎉 App state updated, creating celebration...');
    
    // Add celebration effect
    createLoginCelebration();
    
    // Transition to main app with premium animation
    setTimeout(() => {
        console.log('🎬 Starting transition animation...');
        
        const loginPage = document.getElementById('loginPage');
        const mainApp = document.getElementById('mainApp');
        
        if (loginPage && mainApp) {
            console.log('✅ Both login page and main app elements found');
            
            // Fade out login
            loginPage.style.transition = 'opacity 0.5s ease-out';
            loginPage.style.opacity = '0';
            
            setTimeout(() => {
                loginPage.style.display = 'none';
                loginPage.classList.add('hidden');
                
                mainApp.style.display = 'block';
                mainApp.classList.remove('hidden');
                mainApp.style.opacity = '0';
                
                console.log('🎨 Login page hidden, main app shown');
                
                // Fade in main app
                setTimeout(() => {
                    mainApp.style.transition = 'opacity 0.8s ease-out';
                    mainApp.style.opacity = '1';
                    
                    console.log('🎊 Main app fade-in started');
                    
                    // Initialize main app
                    initializePremiumDashboard();
                }, 100);
            }, 500);
        } else {
            console.error('❌ Login page or main app elements not found');
            console.log('Login page:', !!loginPage);
            console.log('Main app:', !!mainApp);
        }
        
        // Clear login form
        const usernameField = document.getElementById('username');
        const passwordField = document.getElementById('password');
        if (usernameField) usernameField.value = '';
        if (passwordField) passwordField.value = '';
        
        // Reset button
        const submitBtn = document.querySelector('#loginForm .btn-premium');
        const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
        if (submitBtn && btnText) {
            submitBtn.style.opacity = '1';
            submitBtn.style.pointerEvents = 'auto';
            btnText.textContent = 'LOGIN';
        }
        
        showNotification('Welcome to the ultra-premium dashboard, Admin!', 'Access Granted', 'success');
        
        addAwardRecord({
            action: 'Admin Login',
            recipient: 'System',
            amount: 0,
            type: 'manual',
            notes: `Ultra-premium admin access granted on ${today}`
        });
        
        console.log('🎉 Login process completed successfully!');
    }, 1200);
}

function createLoginCelebration() {
    console.log('🎆 Creating login celebration effects...');
    
    // Create celebration particles
    const colors = ['#00FFFF', '#FF00FF', '#FFD700', '#00FF41'];
    
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '8px';
            particle.style.height = '8px';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';
            particle.style.left = '50%';
            particle.style.top = '50%';
            particle.style.boxShadow = `0 0 15px ${particle.style.background}`;
            
            document.body.appendChild(particle);
            
            // Animate particle
            const angle = (Math.PI * 2 * i) / 25;
            const life = 2500;
            
            particle.animate([
                { 
                    transform: 'translate(-50%, -50%) scale(1)',
                    opacity: 1 
                },
                { 
                    transform: `translate(${Math.cos(angle) * 300}px, ${Math.sin(angle) * 300}px) scale(0)`,
                    opacity: 0 
                }
            ], {
                duration: life,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, life);
        }, i * 30);
    }
}

function initializePremiumDashboard() {
    console.log('🎨 Initializing ultra-premium dashboard interface...');
    
    switchToView('dashboard');
    updateAllInterfaces();
    
    // Staggered card animation
    const teamCards = document.querySelectorAll('.team-card');
    console.log('🃏 Found team cards:', teamCards.length);
    
    teamCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });
    
    console.log('✨ Premium dashboard initialized with staggered animations');
}

function addInputGlow(element) {
    const glow = element.parentNode.querySelector('.input-glow');
    if (glow) {
        glow.style.opacity = '0.2';
    }
}

function removeInputGlow(element) {
    const glow = element.parentNode.querySelector('.input-glow');
    if (glow) {
        glow.style.opacity = '0';
    }
}

function setupNavigationListeners() {
    // Navigation buttons with premium effects
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const view = this.dataset.view;
            if (view) {
                addButtonRipple(this, e);
                setTimeout(() => switchToView(view), 200);
            }
        });
        
        // Add hover effects
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Logout button
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            addButtonRipple(this, e);
            handlePremiumLogout();
        });
    }
}

function addButtonRipple(button, event) {
    const ripple = document.createElement('div');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.className = 'ripple-effect';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.3)';
    ripple.style.transform = 'scale(0)';
    ripple.style.pointerEvents = 'none';
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    ripple.animate([
        { transform: 'scale(0)', opacity: 1 },
        { transform: 'scale(1)', opacity: 0 }
    ], {
        duration: 600,
        easing: 'ease-out'
    });
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
}

function handlePremiumLogout() {
    showPremiumConfirmation(
        'Confirm Logout',
        'Are you sure you want to logout from the ultra-premium dashboard?',
        function() {
            appState.isLoggedIn = false;
            
            const loginPage = document.getElementById('loginPage');
            const mainApp = document.getElementById('mainApp');
            
            if (loginPage && mainApp) {
                // Fade out main app
                mainApp.style.transition = 'opacity 0.5s ease-out';
                mainApp.style.opacity = '0';
                
                setTimeout(() => {
                    mainApp.style.display = 'none';
                    mainApp.classList.add('hidden');
                    
                    loginPage.style.display = 'flex';
                    loginPage.classList.remove('hidden');
                    loginPage.style.opacity = '0';
                    
                    setTimeout(() => {
                        loginPage.style.transition = 'opacity 0.8s ease-out';
                        loginPage.style.opacity = '1';
                    }, 100);
                }, 500);
            }
            
            showNotification('Logout successful. See you soon!', 'Session Ended', 'info');
            
            addAwardRecord({
                action: 'Admin Logout',
                recipient: 'System',
                amount: 0,
                type: 'manual',
                notes: 'Admin logged out from ultra-premium dashboard'
            });
        }
    );
}

function setupAwardListeners() {
    // Manual award form
    const awardForm = document.getElementById('awardForm');
    if (awardForm) {
        awardForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleManualAward();
        });
    }
    
    // Quick award buttons with enhanced effects
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('quick-award-btn')) {
            const memberId = parseInt(e.target.dataset.member);
            const amount = parseInt(e.target.dataset.amount);
            
            console.log(`🎯 Quick award clicked: ${amount} tokens to member ${memberId}`);
            
            // Add premium button effect
            addButtonRipple(e.target, e);
            e.target.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                e.target.style.transform = 'scale(1)';
                handleQuickAward(amount, memberId);
            }, 150);
        }
        
        if (e.target.classList.contains('bulk-award')) {
            const amount = parseInt(e.target.dataset.amount);
            addButtonRipple(e.target, e);
            
            setTimeout(() => {
                handleQuickAward(amount, 'all');
            }, 150);
        }
    });
}

function handleQuickAward(amount, target) {
    if (!appState.isLoggedIn) return;
    
    console.log(`🎯 Quick award: ${amount} tokens to target: ${target}`);
    
    if (target === 'all') {
        const totalAmount = amount * appState.teamMembers.length;
        if (totalAmount > appState.tokenPool) {
            showNotification(`Insufficient tokens. Need: ${totalAmount.toLocaleString()}, Available: ${appState.tokenPool.toLocaleString()}`, 'Award Failed', 'error');
            return;
        }
        
        showPremiumConfirmation(
            'Confirm Bulk Award',
            `Award ${amount} tokens to all ${appState.teamMembers.length} team members?\nTotal distribution: ${totalAmount.toLocaleString()} tokens`,
            function() {
                executeAward('all', amount, `Bulk quick award: ${amount} tokens to all members`);
            }
        );
    } else {
        const member = appState.teamMembers.find(m => m.id === target);
        if (!member) {
            showNotification('Team member not found', 'Award Failed', 'error');
            return;
        }
        
        if (amount > appState.tokenPool) {
            showNotification(`Insufficient tokens. Available: ${appState.tokenPool.toLocaleString()}`, 'Award Failed', 'error');
            return;
        }
        
        showPremiumConfirmation(
            'Confirm Quick Award',
            `Award ${amount} tokens to ${member.name}?`,
            function() {
                executeAward(target, amount, `Quick award: ${amount} tokens`);
            }
        );
    }
}

function executeAward(memberId, amount, reason) {
    console.log(`🏆 Executing award: ${amount} tokens to ${memberId}, reason: ${reason}`);
    
    const today = formatDate(new Date());
    let awardedMembers = [];
    
    if (memberId === 'all') {
        appState.teamMembers.forEach(member => {
            appState.tokenPool -= amount;
            member.tokensEarned += amount;
            member.totalAwarded += amount;
            
            const award = {
                amount: amount,
                reason: reason,
                date: new Date(),
                timestamp: Date.now()
            };
            member.recentAwards.unshift(award);
            
            if (member.recentAwards.length > 5) {
                member.recentAwards = member.recentAwards.slice(0, 5);
            }
            
            awardedMembers.push(member.name);
        });
        
        addAwardRecord({
            action: 'Bulk Award',
            recipient: 'All Team Members',
            amount: amount * appState.teamMembers.length,
            type: 'manual',
            notes: reason
        });
    } else {
        const member = appState.teamMembers.find(m => m.id === memberId);
        if (member) {
            appState.tokenPool -= amount;
            member.tokensEarned += amount;
            member.totalAwarded += amount;
            
            const award = {
                amount: amount,
                reason: reason,
                date: new Date(),
                timestamp: Date.now()
            };
            member.recentAwards.unshift(award);
            
            if (member.recentAwards.length > 5) {
                member.recentAwards = member.recentAwards.slice(0, 5);
            }
            
            awardedMembers.push(member.name);
            
            addAwardRecord({
                action: 'Manual Award',
                recipient: member.name,
                amount: amount,
                type: 'manual',
                notes: reason
            });
        }
    }
    
    // Record manual award day
    if (!appState.manualAwardDays.includes(today)) {
        appState.manualAwardDays.push(today);
    }
    
    // Clear form if exists
    const awardForm = document.getElementById('awardForm');
    if (awardForm) {
        awardForm.reset();
    }
    
    // Update UI with premium animations
    updateAllInterfaces();
    addTokenCelebration();
    
    // Show premium notification
    const message = awardedMembers.length === 1 
        ? `${amount.toLocaleString()} tokens awarded to ${awardedMembers[0]}` 
        : `${amount.toLocaleString()} tokens awarded to ${awardedMembers.length} team members (${(amount * awardedMembers.length).toLocaleString()} total)`;
    
    showNotification(message, 'Tokens Distributed', 'success');
    
    console.log('🎯 Premium award executed successfully');
}

function addTokenCelebration() {
    // Create celebration effect for token awards
    const colors = ['#00FFFF', '#FF00FF', '#FFD700'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';
            particle.style.left = '50%';
            particle.style.top = '30%';
            particle.style.boxShadow = `0 0 15px ${particle.style.background}`;
            
            document.body.appendChild(particle);
            
            // Animate particle
            const angle = (Math.PI * 2 * i) / 15;
            
            particle.animate([
                { 
                    transform: 'translate(-50%, -50%) scale(1)',
                    opacity: 1 
                },
                { 
                    transform: `translate(${Math.cos(angle) * 150}px, ${Math.sin(angle) * 150}px) scale(0)`,
                    opacity: 0 
                }
            ], {
                duration: 1500,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 1500);
        }, i * 50);
    }
}

function switchToView(viewName) {
    if (!appState.isLoggedIn) return;
    
    console.log('🎬 Switching to premium view:', viewName);
    
    // Update navigation buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.view === viewName) {
            btn.classList.add('active');
        }
    });
    
    // Hide all views with fade effect
    const views = document.querySelectorAll('.view-container');
    views.forEach(view => {
        view.style.opacity = '0';
        view.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            view.style.display = 'none';
            view.classList.add('hidden');
        }, 200);
    });
    
    // Show target view with premium animation
    setTimeout(() => {
        const targetView = document.getElementById(`${viewName}View`);
        if (targetView) {
            targetView.style.display = 'block';
            targetView.classList.remove('hidden');
            
            setTimeout(() => {
                targetView.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
                targetView.style.opacity = '1';
                targetView.style.transform = 'translateY(0)';
                
                appState.currentView = viewName;
                
                // Update view-specific content
                switch (viewName) {
                    case 'calendar':
                        generatePremiumCalendar();
                        break;
                    case 'award':
                        updateAwardInterface();
                        break;
                    case 'awardLog':
                        updateAwardLogInterface();
                        break;
                }
            }, 100);
        }
    }, 300);
    
    console.log('✨ Successfully switched to premium view:', viewName);
}

function startSystemTimers() {
    // Update interfaces periodically
    updateTimer = setInterval(() => {
        if (appState.isLoggedIn) {
            updateAllInterfaces();
        }
    }, 5000);
    
    console.log('⏰ Premium system timers started');
}

function updateAllInterfaces() {
    updateHeroStatus();
    updateTeamInterface();
    updateActivityInterface();
    updateAwardInterface();
    
    if (appState.currentView === 'calendar') {
        generatePremiumCalendar();
    } else if (appState.currentView === 'awardLog') {
        updateAwardLogInterface();
    }
}

function updateHeroStatus() {
    // Update hero token pool
    const heroTokenPool = document.getElementById('heroTokenPool');
    if (heroTokenPool) {
        const currentValue = parseInt(heroTokenPool.textContent.replace(/,/g, '')) || 0;
        if (currentValue !== appState.tokenPool) {
            animateNumber(heroTokenPool, currentValue, appState.tokenPool);
        }
    }
    
    // Update total distributed
    const totalDistributed = document.getElementById('totalDistributed');
    if (totalDistributed) {
        const distributed = appState.initialTokenPool - appState.tokenPool;
        const currentValue = parseInt(totalDistributed.textContent.replace(/,/g, '')) || 0;
        if (currentValue !== distributed) {
            animateNumber(totalDistributed, currentValue, distributed);
        }
    }
    
    // Update progress ring
    updateProgressRing();
}

function animateNumber(element, from, to) {
    const duration = 1000;
    const steps = 60;
    const stepValue = (to - from) / steps;
    let current = from;
    let step = 0;
    
    const timer = setInterval(() => {
        current += stepValue;
        step++;
        
        if (step >= steps) {
            current = to;
            clearInterval(timer);
        }
        
        element.textContent = Math.round(current).toLocaleString();
    }, duration / steps);
}

function updateProgressRing() {
    const progressFill = document.getElementById('tokenProgress');
    if (progressFill) {
        const percentage = (appState.tokenPool / appState.initialTokenPool) * 100;
        const circumference = 339.292;
        const offset = circumference - (percentage / 100) * circumference;
        
        progressFill.style.strokeDashoffset = offset;
    }
}

function updateTeamInterface() {
    // Helper function to get element ID from name
    function getElementId(name) {
        // Map specific names to their HTML element IDs
        const nameMap = {
            'Ansh Agnihotri': 'ansh',
            'Muskan': 'muskan',
            'Tushar': 'tushar',
            'Yash': 'yash',
            'Vikramjeet': 'vikramjeet',
            'Harsh': 'harsh'
        };

        return nameMap[name] || name.toLowerCase().replace(/[^a-z]/g, '');
    }
    
    appState.teamMembers.forEach(member => {
        const elementId = getElementId(member.name);
        const tokenElement = document.getElementById(`${elementId}Tokens`);
        const progressElement = document.getElementById(`${elementId}Progress`);
        
        if (tokenElement) {
            const currentValue = parseInt(tokenElement.textContent.replace(/,/g, '')) || 0;
            if (currentValue !== member.tokensEarned) {
                animateNumber(tokenElement, currentValue, member.tokensEarned);
                
                // Add pulse effect
                tokenElement.style.animation = 'numberPulse 0.6s ease-in-out';
                setTimeout(() => {
                    tokenElement.style.animation = '';
                }, 600);
            }
        }
        
        if (progressElement) {
            const maxTokens = 1000;
            const percentage = Math.min((member.tokensEarned / maxTokens) * 100, 100);
            progressElement.style.width = `${percentage}%`;
        }
    });
}

function updateActivityInterface() {
    const activityList = document.getElementById('activityList');
    if (activityList && appState.awardHistory.length > 0) {
        const recentActivities = appState.awardHistory.slice(0, 10);
        
        activityList.innerHTML = recentActivities.map(record => `
            <div class="activity-item">
                <div class="activity-icon">🎯</div>
                <div class="activity-content">
                    <div class="activity-title">${record.action}</div>
                    <div class="activity-detail">${record.notes}</div>
                    <div class="activity-time">${formatTime(record.date)}</div>
                </div>
                <div class="activity-amount ${record.amount > 0 ? 'positive' : record.amount < 0 ? 'negative' : 'neutral'}">
                    ${record.amount > 0 ? '+' : ''}${record.amount.toLocaleString()}
                </div>
            </div>
        `).join('');
    }
}

function updateAwardInterface() {
    const availableTokens = document.getElementById('availableTokens');
    if (availableTokens) {
        availableTokens.textContent = appState.tokenPool.toLocaleString();
    }
}

function generatePremiumCalendar() {
    console.log('📅 Generating premium calendar view...');
    // Basic calendar implementation
    const calendarGrid = document.getElementById('calendarGrid');
    if (!calendarGrid) return;
    
    const year = appState.calendarDate.getFullYear();
    const month = appState.calendarDate.getMonth();
    
    const monthTitle = document.getElementById('currentMonth');
    if (monthTitle) {
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                          'July', 'August', 'September', 'October', 'November', 'December'];
        monthTitle.textContent = `${monthNames[month]} ${year}`;
    }
    
    calendarGrid.innerHTML = '';
    
    // Add day headers
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayHeaders.forEach(day => {
        const headerElement = document.createElement('div');
        headerElement.className = 'calendar-day-header';
        headerElement.textContent = day;
        headerElement.style.cssText = `
            padding: 10px;
            text-align: center;
            font-weight: 700;
            color: rgba(255, 255, 255, 0.6);
            font-size: 0.9rem;
        `;
        calendarGrid.appendChild(headerElement);
    });
    
    // Generate calendar days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Add days of month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        const dateStr = formatDate(new Date(year, month, day));
        const today = formatDate(new Date());
        
        if (dateStr === today) {
            dayElement.style.background = 'var(--neon-cyan)';
            dayElement.style.color = '#000000';
        }
        
        if (appState.adminLoginDays.includes(dateStr)) {
            dayElement.style.border = '2px solid var(--neon-cyan)';
        }
        
        if (appState.manualAwardDays.includes(dateStr)) {
            dayElement.style.background = 'rgba(255, 0, 255, 0.3)';
        }
        
        calendarGrid.appendChild(dayElement);
    }
}

function updateAwardLogInterface() {
    const logTableBody = document.getElementById('logTableBody');
    if (!logTableBody) return;
    
    if (appState.awardHistory.length === 0) {
        logTableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: rgba(255, 255, 255, 0.5); font-style: italic;">No award records found</td></tr>';
    } else {
        const records = appState.awardHistory.slice(0, 50);
        logTableBody.innerHTML = records.map(record => `
            <tr>
                <td>${formatDate(record.date)}</td>
                <td>${record.action}</td>
                <td>${record.recipient}</td>
                <td class="${record.amount > 0 ? 'positive' : record.amount < 0 ? 'negative' : 'neutral'}">${record.amount > 0 ? '+' : ''}${record.amount.toLocaleString()}</td>
                <td><span class="type-badge ${record.type}">${record.type.toUpperCase()}</span></td>
                <td>${record.notes}</td>
            </tr>
        `).join('');
    }
}

function setupCalendarListeners() {
    const prevBtn = document.getElementById('prevMonth');
    const nextBtn = document.getElementById('nextMonth');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            addButtonRipple(this, e);
            navigateCalendar(-1);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            addButtonRipple(this, e);
            navigateCalendar(1);
        });
    }
}

function navigateCalendar(direction) {
    appState.calendarDate.setMonth(appState.calendarDate.getMonth() + direction);
    generatePremiumCalendar();
}

function setupModalListeners() {
    const confirmCancel = document.getElementById('confirmCancel');
    if (confirmCancel) {
        confirmCancel.addEventListener('click', function(e) {
            e.preventDefault();
            addButtonRipple(this, e);
            setTimeout(() => hidePremiumConfirmation(), 150);
        });
    }
    
    const confirmOk = document.getElementById('confirmOk');
    if (confirmOk) {
        confirmOk.addEventListener('click', function(e) {
            e.preventDefault();
            addButtonRipple(this, e);
            setTimeout(() => {
                if (currentConfirmCallback) {
                    currentConfirmCallback();
                    currentConfirmCallback = null;
                }
                hidePremiumConfirmation();
            }, 150);
        });
    }
    
    // Click outside modal to close
    document.addEventListener('click', function(e) {
        const modal = document.getElementById('confirmModal');
        if (modal && e.target === modal) {
            hidePremiumConfirmation();
        }
    });
}

function addAwardRecord(record) {
    const newRecord = {
        id: Date.now(),
        date: record.date || new Date(),
        action: record.action || 'Unknown',
        recipient: record.recipient || 'Unknown',
        amount: record.amount || 0,
        type: record.type || 'unknown',
        notes: record.notes || ''
    };
    
    appState.awardHistory.unshift(newRecord);
    
    if (appState.awardHistory.length > 1000) {
        appState.awardHistory = appState.awardHistory.slice(0, 1000);
    }
}

function clearAllNotifications() {
    const toastContainer = document.getElementById('toastContainer');
    if (toastContainer) {
        toastContainer.innerHTML = '';
    }
}

function showNotification(message, title, type = 'info') {
    // Simple notification system for better compatibility
    console.log(`🔔 Notification: ${title} - ${message}`);

    // Try to show premium notification if container exists
    const toastContainer = document.getElementById('toastContainer');
    if (toastContainer) {
        showPremiumNotification(message, title, type);
    } else {
        // Fallback to alert
        alert(`${title}: ${message}`);
    }
}

function showPremiumNotification(message, title, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Add premium glow effect based on type
    const glowColors = {
        success: '#00FF41',
        error: '#ff4757',
        warning: '#FF4500',
        info: '#00FFFF'
    };
    
    toast.style.boxShadow = `0 0 30px ${glowColors[type] || glowColors.info}33`;
    
    toast.innerHTML = `
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
    `;
    
    toastContainer.appendChild(toast);
    
    // Add entrance animation
    toast.style.transform = 'translateX(100%)';
    toast.style.opacity = '0';
    
    setTimeout(() => {
        toast.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        toast.style.transform = 'translateX(0)';
        toast.style.opacity = '1';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        toast.style.opacity = '0';
        
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 400);
    }, 4000);
}

function showPremiumConfirmation(title, message, onConfirm) {
    const confirmModal = document.getElementById('confirmModal');
    if (!confirmModal) {
        // Fallback to confirm dialog
        if (confirm(`${title}\n\n${message}`)) {
            if (onConfirm) onConfirm();
        }
        return;
    }
    
    const titleElement = document.getElementById('confirmTitle');
    const messageElement = document.getElementById('confirmMessage');
    
    if (titleElement) titleElement.textContent = title;
    if (messageElement) messageElement.textContent = message;
    
    currentConfirmCallback = onConfirm;
    
    confirmModal.style.display = 'flex';
    confirmModal.classList.remove('hidden');
    confirmModal.style.opacity = '0';
    
    setTimeout(() => {
        confirmModal.style.transition = 'opacity 0.3s ease-out';
        confirmModal.style.opacity = '1';
    }, 100);
}

function hidePremiumConfirmation() {
    const confirmModal = document.getElementById('confirmModal');
    if (confirmModal) {
        confirmModal.style.opacity = '0';
        
        setTimeout(() => {
            confirmModal.style.display = 'none';
            confirmModal.classList.add('hidden');
        }, 300);
    }
    
    currentConfirmCallback = null;
}

function handleManualAward() {
    const memberSelect = document.getElementById('memberSelect');
    const tokenAmountField = document.getElementById('tokenAmount');
    const reasonField = document.getElementById('awardReason');
    
    if (!memberSelect || !tokenAmountField || !reasonField) {
        showNotification('Form elements not found', 'System Error', 'error');
        return;
    }
    
    const memberId = memberSelect.value;
    const tokenAmount = parseInt(tokenAmountField.value);
    const reason = reasonField.value.trim();
    
    if (!memberId) {
        showNotification('Please select a team member', 'Invalid Input', 'error');
        return;
    }
    
    if (!tokenAmount || tokenAmount <= 0) {
        showNotification('Please enter a valid token amount', 'Invalid Input', 'error');
        return;
    }
    
    if (!reason) {
        showNotification('Please provide a reason for the award', 'Invalid Input', 'error');
        return;
    }
    
    if (memberId === 'all') {
        const totalAmount = tokenAmount * appState.teamMembers.length;
        if (totalAmount > appState.tokenPool) {
            showNotification(`Insufficient tokens for all members. Need: ${totalAmount.toLocaleString()}, Available: ${appState.tokenPool.toLocaleString()}`, 'Award Failed', 'error');
            return;
        }
        
        showPremiumConfirmation(
            'Confirm Manual Award',
            `Award ${tokenAmount} tokens to all ${appState.teamMembers.length} team members?\nTotal: ${totalAmount.toLocaleString()} tokens\nReason: ${reason}`,
            function() {
                executeAward('all', tokenAmount, reason);
            }
        );
    } else {
        const member = appState.teamMembers.find(m => m.id === parseInt(memberId));
        if (!member) {
            showNotification('Team member not found', 'Award Failed', 'error');
            return;
        }
        
        if (tokenAmount > appState.tokenPool) {
            showNotification(`Insufficient tokens. Available: ${appState.tokenPool.toLocaleString()}`, 'Award Failed', 'error');
            return;
        }
        
        showPremiumConfirmation(
            'Confirm Manual Award',
            `Award ${tokenAmount} tokens to ${member.name}?\nReason: ${reason}`,
            function() {
                executeAward(parseInt(memberId), tokenAmount, reason);
            }
        );
    }
}

// Utility Functions
function formatDate(date) {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().split('T')[0];
}

function formatTime(date) {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}

// Cleanup on page unload
window.addEventListener('beforeunload', function() {
    if (updateTimer) clearInterval(updateTimer);
    particleAnimations.forEach(animation => {
        if (animation.cancel) animation.cancel();
    });
});

// Add dynamic CSS for enhanced animations
const dynamicStyle = document.createElement('style');
dynamicStyle.textContent = `
    .positive { color: var(--neon-green) !important; }
    .negative { color: #ff4757 !important; }
    .neutral { color: rgba(255, 255, 255, 0.7) !important; }
    
    .type-badge {
        display: inline-block;
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 0.7rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
    
    .type-badge.manual { background: rgba(0, 255, 255, 0.2); color: var(--neon-cyan); }
    .type-badge.auto { background: rgba(255, 215, 0, 0.2); color: var(--neon-gold); }
    .type-badge.system { background: rgba(255, 255, 255, 0.1); color: rgba(255, 255, 255, 0.8); }
    
    .activity-content {
        flex: 1;
    }
    
    .activity-title {
        font-weight: 600;
        color: #ffffff;
        margin-bottom: 4px;
    }
    
    .activity-detail {
        font-size: 0.9rem;
        color: rgba(255, 255, 255, 0.7);
        margin-bottom: 4px;
    }
    
    .activity-time {
        font-size: 0.8rem;
        color: rgba(255, 255, 255, 0.5);
    }
    
    .activity-amount {
        font-weight: 700;
        font-size: 1.1rem;
    }
    
    .activity-icon {
        font-size: 1.5rem;
        margin-right: 15px;
    }
`;
document.head.appendChild(dynamicStyle);

console.log('🎉 Ultra Premium Riko Token System - Fully Loaded and Ready with Debug Mode!');