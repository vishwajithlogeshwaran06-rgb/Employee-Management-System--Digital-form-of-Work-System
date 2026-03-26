// Navigation Helper - Add this to all HTML files
// This script provides redirect functions while keeping original design

function redirectTo(page) {
    // Map of page names to file names
    const pageMap = {
        'login': 'firstpage.html',
        'employee-dashboard': 'employee_dashboard.html',
        'admin-dashboard': 'admin_dashboard.html',
        'add-emp': 'add_emp.html',
        'summary-emp': 'summary_emp.html',
        'salary': 'salary.html',
        'leave': 'leave_replace.html',
        'feedback': 'Feedback.html',
        'shift': 'Shift.html',
        'shift-assignment': 'ShiftAssignment.html',
        'work-check': 'empWorkCheck.html',
        'admin-attendance': 'admin_attendance.html',
        'profile': 'profile.html',
        'employee-profile': 's.html',
        'notifications-admin': 'admin_notifications.html',
        'notifications-emp': 'employee_notification.html',
        'payroll': 'payroll_processing.html',
        'payroll-structure': 'admin_payroll_structure.html',
        'documents': 'Addingdocuments.html',
        'help': 'employee_help.html',
        'sample': 'sample.html',
        'index2': 'index2.html',
        'emp-attendence': 'emp_attendence.html',
        'attendence': 'attendence.html',
        'admin-documents': 'admin_Document.html'
        
    };
    
    if (pageMap[page]) {
        window.location.href = pageMap[page];
    } else {
        console.error('Page not found:', page);
    }
}

// Helper function to add nav button
function addNavButton(buttonText, pageName, containerId = 'nav-buttons') {
    const container = document.getElementById(containerId);
    if (container) {
        const btn = document.createElement('button');
        btn.textContent = buttonText;
        btn.onclick = () => redirectTo(pageName);
        btn.style.cssText = 'padding: 10px 15px; margin: 5px; border: none; border-radius: 5px; background: #2dd4bf; color: white; cursor: pointer;';
        container.appendChild(btn);
    }
}

// Storage helper for user session
function setUser(username, role) {
    localStorage.setItem('currentUser', JSON.stringify({ username, role, login_time: new Date().getTime() }));
}

function getUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function clearUser() {
    localStorage.removeItem('currentUser');
}

// Fetch employee details from database
async function fetchEmployeeData(username) {
    try {
        const response = await fetch(`http://127.0.0.1:8000/api/employee/?username=${username}`);
        if (response.ok) {
            const data = await response.json();
            return data;
        } else {
            console.error('Employee not found');
            return null;
        }
    } catch (error) {
        console.error('Error fetching employee data:', error);
        return null;
    }
}

// Fetch all employees
async function fetchAllEmployees() {
    try {
        const response = await fetch('http://127.0.0.1:8000/api/employees/');
        if (response.ok) {
            const data = await response.json();
            return data.employees || [];
        } else {
            console.error('Error fetching employees');
            return [];
        }
    } catch (error) {
        console.error('Error fetching employees:', error);
        return [];
    }
}

// Check if user is logged in
function checkLogin() {
    const user = getUser();
    if (!user && !window.location.href.includes('firstpage.html')) {
        redirectTo('login');
    }
}

// Navigate back to previous page
function goBackPage() {
    window.history.back();
}

// Navigate to appropriate dashboard based on user role
function goHomePage() {
    const user = getUser();
    if (user && user.role === 'admin') {
        redirectTo('admin-dashboard');
    } else if (user && user.role === 'employee') {
        redirectTo('employee-dashboard');
    } else {
        redirectTo('login');
    }
}

// Profile dropdown toggle function
function toggleDropdown(event) {
    event.stopPropagation();
    event.currentTarget.classList.toggle('active');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    checkLogin();
});
