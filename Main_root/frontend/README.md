# Employee Management System - Navigation Guide

## 📋 Overview
This is a complete Employee Management System (EMS) with all pages properly connected through navigation. The system has been set up with automatic redirects using buttons already present in each page.

## 🎯 Features

### Employee Features
- **Dashboard**: Overview of all employee functions
- **Attendance**: Clock in/out and work tracking
- **Shift Duty**: View assigned shifts and schedules
- **Salary & Payroll**: View salary slips and payment history
- **Leave Request**: Apply for leave with reasons
- **Document Wallet**: Upload and manage employee documents
- **Notifications**: Receive important notifications
- **Help & Support**: Contact manager and submit support tickets

### Admin Features
- **Dashboard**: Admin overview and controls
- **Manage Employees**: Add, edit, and delete employees
- **Manage Attendance**: Track employee attendance
- **Assign Duty & Shift**: Schedule shifts for employees
- **Payroll Processing**: Process monthly salary
- **Notifications**: View and manage employee notifications
- **Documents**: Manage employee documents
- **Salary Structure**: Configure salary components

---

## 🚀 How to Use

### 1. **Starting the Application**
- Open **`firstpage.html`** in your web browser
- This is the login page with role selection

### 2. **Login**
- Select your role: **Employee** or **Admin**
- Enter any username (for demo)
- Enter any password (for demo)
- Click **"Login"** button

### 3. **Navigation Flow**

#### For Employees:
```
Login (firstpage.html)
    ↓
Dashboard (employee_dashboard.html)
    ├─→ Click "Attendance" → (empWorkCheck.html)
    ├─→ Click "Shift Duty" → (Shift.html)
    ├─→ Click "Salary & Payroll" → (salary.html)
    ├─→ Click "Leave Request" → (leave&replace.html)
    ├─→ Click "Document Wallet" → (Addingdocuments.html)
    ├─→ Click "Notifications" → (employee_notification.html)
    └─→ Click "Help & Support" → (employee_help.html)
```

#### For Admins:
```
Login (firstpage.html)
    ↓
Admin Dashboard (admin_dashboard.html)
    ├─→ Click "Manage Employees" → (add_emp.html)
    ├─→ Click "Manage Attendance" → (empWorkCheck.html)
    ├─→ Click "Assign Duty & Shift" → (ShiftAssignment.html)
    ├─→ Click "Payroll Processing" → (payroll_processing.html)
    ├─→ Click "Notifications & Alerts" → (admin_notifications.html)
    └─→ Click "Documents" → (Addingdocuments.html)
```

---

## 📂 Files & Their Purpose

### Main Pages
| File | Purpose |
|------|---------|
| `firstpage.html` | Login & Registration portal |
| `employee_dashboard.html` | Employee main dashboard |
| `admin_dashboard.html` | Admin main dashboard |

### Employee Pages
| File | Purpose |
|------|---------|
| `empWorkCheck.html` | Attendance and work tracking |
| `Shift.html` | Shift schedule viewing |
| `salary.html` | Salary and payslip details |
| `leave&replace.html` | Leave request form |
| `Addingdocuments.html` | Document wallet |
| `employee_notification.html` | Employee notifications |
| `employee_help.html` | Help and support |

### Admin Pages
| File | Purpose |
|------|---------|
| `add_emp.html` | Add/Manage employees |
| `ShiftAssignment.html` | Assign shifts to employees |
| `payroll_processing.html` | Process monthly payroll |
| `admin_notifications.html` | Admin notification center |
| `admin_payroll_structure.html` | Configure salary structure |
| `summary_emp.html` | View all employees list |

### Other Pages
| File | Purpose |
|------|---------|
| `profile.html` | User profile management |
| `index2.html` | Admin profile |
| `s.html` | Additional profile page |
| `sample.html` | Work management system |

---

## 🔧 Navigation System

### How Redirects Work

All pages now include a **`navigation.js`** file that provides:

1. **`redirectTo(page)`** - Navigate to any page by name
   ```javascript
   redirectTo('employee-dashboard');  // Go to employee dashboard
   redirectTo('salary');               // Go to salary page
   redirectTo('login');                // Go to login page
   ```

2. **Login Management** - User data stored in localStorage
   ```javascript
   setUser(username, role);   // Save user login info
   getUser();                 // Retrieve user info
   clearUser();              // Logout
   ```

3. **Automatic Redirects** - Buttons already configured to use new navigation
   - All dashboard cards
   - Sidebar menu items
   - Action buttons
   - Back buttons

### Page Name Mappings

```javascript
'login' → firstpage.html
'employee-dashboard' → employee_dashboard.html
'admin-dashboard' → admin_dashboard.html
'add-emp' → add_emp.html
'salary' → salary.html
'leave' → leave&replace.html
'shift' → Shift.html
'shift-assignment' → ShiftAssignment.html
'work-check' → empWorkCheck.html
'profile' → profile.html
'notifications-admin' → admin_notifications.html
'notifications-emp' → employee_notification.html
'payroll' → payroll_processing.html
'documents' → Addingdocuments.html
'help' → employee_help.html
```

---

## 💾 Data Storage

- **User Session**: Stored in `localStorage` as `currentUser`
- **Employee Data**: Can be stored in `localStorage` as `employees`
- **Shift Data**: Can be stored in `localStorage` as `shiftAssignments`
- **Work Data**: Can be stored in `localStorage` as `works`

---

## 🎨 Design

All pages maintain their **original design and styling**:
- Teal color scheme (#2dd4bf, #0f766e)
- Responsive layouts
- Font Awesome icons
- Google Fonts (Poppins)
- Smooth transitions and animations

---

## 📝 Demo Credentials

For testing, use any credentials:
- **Username**: Any text (e.g., "john", "admin", "test")
- **Password**: Any text (e.g., "password", "1234", etc.)
- **Role**: Select Employee or Admin

---

## ⚡ Quick Start

1. **Download/Open** the project folder
2. **Open** `firstpage.html` in your browser
3. **Select** your role (Employee/Admin)
4. **Login** with any username/password
5. **Navigate** using the buttons and menu items on each page
6. **All pages work seamlessly** with proper redirects

---

## 🔐 Security Notes

- This is a **demo system** - no actual authentication
- All data stored locally in browser (localStorage)
- Refresh the browser to clear session
- For production, implement actual backend authentication

---

## 🆘 Troubleshooting

### Page won't load?
- Ensure all files are in the same folder
- Check browser console for errors
- Clear browser cache and refresh

### Navigation not working?
- Verify `navigation.js` is in the same folder as HTML files
- Check browser console for errors
- Ensure you're logged in first

### Data not persisting?
- Check if localStorage is enabled
- Clear and login again
- Some browsers disable localStorage in private mode

---

## 📞 Support

For adding new pages or modifying navigation:
1. Create the new HTML page
2. Add `<script src="navigation.js"></script>` in the `<head>`
3. Use `redirectTo('page-name')` for navigation
4. Add mapping to `navigation.js` if needed

---

**Created**: January 2026  
**Status**: ✅ Complete and Ready to Use  
**All Pages Connected**: ✅ Yes
