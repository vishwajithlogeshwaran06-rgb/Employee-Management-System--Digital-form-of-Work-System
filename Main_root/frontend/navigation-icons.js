// Navigation Icons Injector
// Add navigation back and home icons to pages

function initializeNavIcons() {
    // Create container
    const container = document.createElement('div');
    container.className = 'nav-icons-container';
    container.id = 'nav-icons-container';

    // Create back button
    const backBtn = document.createElement('button');
    backBtn.className = 'nav-icon-btn back-alt';
    backBtn.title = 'Go Back';
    backBtn.innerHTML = '<i class="fa-solid fa-arrow-left"></i>';
    backBtn.onclick = (e) => {
        e.stopPropagation();
        goBackPage();
    };

    // Create home button
    const homeBtn = document.createElement('button');
    homeBtn.className = 'nav-icon-btn home-alt';
    homeBtn.title = 'Go Home';
    homeBtn.innerHTML = '<i class="fa-solid fa-house"></i>';
    homeBtn.onclick = (e) => {
        e.stopPropagation();
        goHomePage();
    };

    // Append buttons to container
    container.appendChild(backBtn);
    container.appendChild(homeBtn);

    // Append container to body
    document.body.appendChild(container);
}

function initializeProfileContainer() {
    // Check if profile container already exists
    if (document.querySelector('.profile-container')) {
        return; // Already exists
    }

    // Get user info to determine profile initial and redirect
    const user = getUser();
    let profileInitial = 'U'; // Default
    let profileRedirect = 'profile'; // Default

    if (user && user.role === 'admin') {
        profileInitial = 'A';
        profileRedirect = 'profile'; // Admin uses general profile
    } else if (user && user.role === 'employee') {
        profileInitial = 'E';
        profileRedirect = 'employee-profile'; // Employee uses employee-profile
    }

    // Create profile container
    const profileContainer = document.createElement('div');
    profileContainer.className = 'profile-container';
    profileContainer.onclick = (event) => toggleDropdown(event);

    profileContainer.innerHTML = `
        <div class="profile" id="profileInitial">${profileInitial}</div>
        <span class="dropdown-arrow">▼</span>
        <div class="dropdown-menu" style="display: none;">
            <button class="dropdown-item" onclick="event.stopPropagation(); redirectTo('${profileRedirect}')"><i class="fa-solid fa-user"></i> Profile</button>
            <button class="dropdown-item" onclick="event.stopPropagation(); clearUser(); redirectTo('login')"><i class="fa-solid fa-sign-out-alt"></i> Logout</button>
        </div>
    `;

    // Append to body instead of header for consistent positioning
    document.body.appendChild(profileContainer);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Only add icons if not on excluded pages
    const pathname = window.location.pathname;
    const filename = pathname.substring(pathname.lastIndexOf('/') + 1) || 'index.html';
    
    const excludedPages = ['employee_dashboard.html', 'admin_dashboard.html', 'EnterSystem.html', 'firstpage.html'];
    
    if (!excludedPages.includes(filename)) {
        // Check if nav icons already exist
        if (!document.getElementById('nav-icons-container')) {
            initializeNavIcons();
        }
        
        // Add profile container if it doesn't exist
        initializeProfileContainer();
    }
});

// Close dropdown when clicking outside
document.addEventListener('click', (event) => {
    const profileContainer = document.querySelector('.profile-container');
    if (profileContainer && !profileContainer.contains(event.target)) {
        profileContainer.classList.remove('active');
    }
});
