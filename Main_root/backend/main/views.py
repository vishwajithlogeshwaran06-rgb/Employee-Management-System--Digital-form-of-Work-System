import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.hashers import make_password, check_password
from .models import Employee
import random
from django.core.mail import send_mail
from django.utils import timezone

@csrf_exempt
def register(request):
    if request.method == "POST":
        data = json.loads(request.body)

        username = data.get("username")
        email = data.get("email")
        password = data.get("password")
        role = data.get("role", "employee")
        mobile = data.get("mobile", "")
        employee_id = data.get("employee_id", "")
        department = data.get("department", "")

        # Validation
        if not username or not email or not password:
            return JsonResponse({"error": "Username, email, and password are required"}, status=400)

        if len(password) < 6:
            return JsonResponse({"error": "Password must be at least 6 characters long"}, status=400)

        # Check existing user
        if Employee.objects.filter(username=username).exists():
            return JsonResponse({"error": "Username already exists"}, status=400)

        if Employee.objects.filter(email=email).exists():
            return JsonResponse({"error": "Email already exists"}, status=400)

        # Hash password and create user
        hashed_password = make_password(password)
        user = Employee.objects.create(
            username=username,
            email=email,
            password=hashed_password,
            role=role,
            mobile=mobile,
            employee_id=employee_id,
            department=department
        )

        return JsonResponse({
            "message": "User registered successfully",
            "username": user.username,
            "role": user.role
        })

    return JsonResponse({"error": "Invalid request"}, status=405)


# =========================
# CREATE EMPLOYEE (Admin)
# =========================
@csrf_exempt
def create_employee(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            
            username = data.get("username")
            email = data.get("email")
            password = data.get("password", "defaultPass123")
            employee_id = data.get("employee_id", "")
            mobile = data.get("mobile", "")
            department = data.get("department", "")
            designation = data.get("designation", "")
            salary = data.get("salary", 0)
            join_date = data.get("join_date")
            latitude = data.get("latitude")
            longitude = data.get("longitude")
            radius = data.get("radius", 100)
            
            # Validation
            if not username or not email:
                return JsonResponse({"error": "Username and email are required"}, status=400)
            
            # Check if employee already exists
            if Employee.objects.filter(username=username).exists():
                return JsonResponse({"error": "Username already exists"}, status=400)
            
            if Employee.objects.filter(email=email).exists():
                return JsonResponse({"error": "Email already exists"}, status=400)
            
            # Hash password
            hashed_password = make_password(password)
            
            # Create employee
            employee = Employee.objects.create(
                username=username,
                email=email,
                password=hashed_password,
                role="employee",
                employee_id=employee_id,
                mobile=mobile,
                department=department,
                designation=designation,
                salary=salary,
                join_date=join_date,
                latitude=latitude,
                longitude=longitude,
                radius=radius
            )
            
            return JsonResponse({
                "message": "Employee created successfully",
                "employee": {
                    "id": employee.id,
                    "username": employee.username,
                    "email": employee.email,
                    "employee_id": employee.employee_id,
                    "department": employee.department
                }
            }, status=201)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)
    
    return JsonResponse({"error": "Invalid request"}, status=405)


# =========================
# =========================
# LOGIN API
# =========================
@csrf_exempt
def login_view(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON format"}, status=400)

        username = data.get("username")
        password = data.get("password")
        role = data.get("role", "employee")

        # Validation
        if not username or not password:
            return JsonResponse({"error": "Username and password are required"}, status=400)

        try:
            user = Employee.objects.get(username=username, role=role)

            # Check password
            if check_password(password, user.password):
                return JsonResponse({
                    "message": "Login successful",
                    "username": user.username,
                    "role": user.role,
                    "email": user.email
                })
            else:
                return JsonResponse({"error": "Invalid password"}, status=401)

        except Employee.DoesNotExist:
            return JsonResponse({"error": "Invalid username or role"}, status=401)
        except Exception as e:
            import logging
            logger = logging.getLogger(__name__)
            logger.error(f"Login error: {str(e)}")
            return JsonResponse({"error": "Server error. Please try again later."}, status=500)

    return JsonResponse({"error": "Invalid request method. Use POST."}, status=405)


# =========================
# GOOGLE LOGIN
# =========================
from google.oauth2 import id_token
from google.auth.transport import requests

@csrf_exempt
def google_login(request):
    body = json.loads(request.body)
    token = body.get("token")

    try:
        idinfo = id_token.verify_oauth2_token(
            token,
            requests.Request(),
            "331553824144-xxxx.apps.googleusercontent.com"
        )

        email = idinfo.get("email")
        name = idinfo.get("name")

        # Auto-create user if not exists
        user, created = Employee.objects.get_or_create(
            email=email,
            defaults={
                "username": name,
                "password": "google_auth",
                "role": "employee"
            }
        )

        return JsonResponse({
            "username": user.username,
            "role": user.role
        })

    except Exception as e:
        return JsonResponse({"error": str(e)}, status=400)


# =========================
# GET ALL EMPLOYEES API
# =========================
@csrf_exempt
def get_all_employees(request):
    if request.method == "GET":
        try:
            employees = Employee.objects.filter(role='employee').values(
                'id', 'username', 'email', 'mobile', 'employee_id', 'department'
            )
            employees_list = list(employees)
            return JsonResponse({
                "message": "Employees retrieved successfully",
                "count": len(employees_list),
                "employees": employees_list
            })
        except Exception as e:
            import logging
            logger = logging.getLogger(__name__)
            logger.error(f"Error fetching employees: {str(e)}")
            return JsonResponse({"error": "Server error. Please try again later."}, status=500)
    
    return JsonResponse({"error": "Invalid request method. Use GET."}, status=405)


# =========================
# GET SINGLE EMPLOYEE API
# =========================
@csrf_exempt
def get_employee(request, employee_id=None):
    if request.method == "GET":
        try:
            if employee_id:
                employee = Employee.objects.get(id=employee_id)
            else:
                # Get by username from query parameter
                username = request.GET.get('username')
                if not username:
                    return JsonResponse({"error": "Username or ID required"}, status=400)
                employee = Employee.objects.get(username=username)
            
            return JsonResponse({
                "id": employee.id,
                "username": employee.username,
                "email": employee.email,
                "mobile": employee.mobile,
                "employee_id": employee.employee_id,
                "department": employee.department,
                "designation": employee.designation,
                "salary": str(employee.salary) if employee.salary else None,
                "join_date": employee.join_date,
                "role": employee.role
            })
        except Employee.DoesNotExist:
            return JsonResponse({"error": "Employee not found"}, status=404)
        except Exception as e:
            import logging
            logger = logging.getLogger(__name__)
            logger.error(f"Error fetching employee: {str(e)}")
            return JsonResponse({"error": "Server error. Please try again later."}, status=500)
    
    elif request.method == "DELETE":
        try:
            if not employee_id:
                return JsonResponse({"error": "Employee ID required"}, status=400)
            
            employee = Employee.objects.get(id=employee_id)
            employee.delete()
            
            return JsonResponse({
                "message": "Employee deleted successfully"
            })
        except Employee.DoesNotExist:
            return JsonResponse({"error": "Employee not found"}, status=404)
        except Exception as e:
            import logging
            logger = logging.getLogger(__name__)
            logger.error(f"Error deleting employee: {str(e)}")
            return JsonResponse({"error": "Server error"}, status=500)
    
    return JsonResponse({"error": "Invalid request method. Use GET or DELETE."}, status=405)


# =========================
# CREATE WORK/TASK API
# =========================
from .models import Work

@csrf_exempt
def create_work(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            
            employee_id = data.get("employee_id")
            title = data.get("title")
            description = data.get("description")
            assigned_by = data.get("assigned_by")  # Admin username
            priority = data.get("priority", "medium")
            deadline = data.get("deadline", None)
            
            # Validation
            if not employee_id or not title or not description or not assigned_by:
                return JsonResponse({"error": "employee_id, title, description, and assigned_by are required"}, status=400)
            
            # Get employee
            employee = Employee.objects.get(id=employee_id)
            
            # Create work
            work = Work.objects.create(
                employee=employee,
                title=title,
                description=description,
                assigned_by=assigned_by,
                priority=priority,
                deadline=deadline if deadline else None,
                status='pending'
            )
            
            return JsonResponse({
                "message": "Work assigned successfully",
                "work_id": work.id,
                "employee": employee.username,
                "title": work.title,
                "status": work.status
            })
        
        except Employee.DoesNotExist:
            return JsonResponse({"error": "Employee not found"}, status=404)
        except Exception as e:
            import logging
            logger = logging.getLogger(__name__)
            logger.error(f"Error creating work: {str(e)}")
            return JsonResponse({"error": "Server error. Please try again later."}, status=500)
    
    return JsonResponse({"error": "Invalid request method. Use POST."}, status=405)


# =========================
# GET WORK FOR EMPLOYEE API
# =========================
@csrf_exempt
def get_employee_work(request, employee_id=None):
    if request.method == "GET":
        try:
            if not employee_id:
                username = request.GET.get('username')
                if not username:
                    return JsonResponse({"error": "employee_id or username required"}, status=400)
                employee = Employee.objects.get(username=username)
                employee_id = employee.id
            
            works = Work.objects.filter(employee_id=employee_id).values(
                'id', 'title', 'description', 'status', 'priority', 'deadline', 
                'assigned_by', 'created_at', 'remarks'
            ).order_by('-created_at')
            
            works_list = list(works)
            return JsonResponse({
                "message": "Work retrieved successfully",
                "count": len(works_list),
                "work": works_list
            })
        
        except Employee.DoesNotExist:
            return JsonResponse({"error": "Employee not found"}, status=404)
        except Exception as e:
            import logging
            logger = logging.getLogger(__name__)
            logger.error(f"Error fetching employee work: {str(e)}")
            return JsonResponse({"error": "Server error. Please try again later."}, status=500)
    
    return JsonResponse({"error": "Invalid request method. Use GET."}, status=405)


# =========================
# GET ALL WORK ASSIGNMENTS (for admin)
# =========================
@csrf_exempt
def get_all_work(request):
    if request.method == "GET":
        try:
            works = Work.objects.all().values(
                'id', 'employee_id', 'title', 'description', 'status', 'priority', 
                'deadline', 'assigned_by', 'created_at', 'remarks'
            ).order_by('-created_at')
            
            works_list = list(works)
            return JsonResponse({
                "message": "All work retrieved successfully",
                "count": len(works_list),
                "work": works_list
            })
        
        except Exception as e:
            import logging
            logger = logging.getLogger(__name__)
            logger.error(f"Error fetching all work: {str(e)}")
            return JsonResponse({"error": "Server error. Please try again later."}, status=500)
    
    return JsonResponse({"error": "Invalid request method. Use GET."}, status=405)


# =========================
# UPDATE WORK STATUS API
# =========================
@csrf_exempt
def update_work_status(request, work_id):
    if request.method == "PUT":
        try:
            data = json.loads(request.body)
            status = data.get("status")
            remarks = data.get("remarks", "")
            
            if not status:
                return JsonResponse({"error": "status is required"}, status=400)
            
            work = Work.objects.get(id=work_id)
            work.status = status
            if remarks:
                work.remarks = remarks
            work.save()
            
            return JsonResponse({
                "message": "Work status updated successfully",
                "work_id": work.id,
                "status": work.status
            })
        
        except Work.DoesNotExist:
            return JsonResponse({"error": "Work not found"}, status=404)
        except Exception as e:
            import logging
            logger = logging.getLogger(__name__)
            logger.error(f"Error updating work: {str(e)}")
            return JsonResponse({"error": "Server error. Please try again later."}, status=500)
    
    return JsonResponse({"error": "Invalid request method. Use PUT."}, status=405)


# =========================
# DELETE WORK API
# =========================
@csrf_exempt
def delete_work(request, work_id):
    if request.method == "DELETE":
        try:
            work = Work.objects.get(id=work_id)
            title = work.title
            work.delete()
            
            return JsonResponse({
                "message": f"Work '{title}' deleted successfully"
            })
        
        except Work.DoesNotExist:
            return JsonResponse({"error": "Work not found"}, status=404)
        except Exception as e:
            import logging
            logger = logging.getLogger(__name__)
            logger.error(f"Error deleting work: {str(e)}")
            return JsonResponse({"error": "Server error. Please try again later."}, status=500)
    
    return JsonResponse({"error": "Invalid request method. Use DELETE."}, status=405)

@csrf_exempt
def send_otp(request):
    if request.method == "POST":
        data = json.loads(request.body)
        email = data.get("email")   # ✅ FIXED

        print("Incoming email:", email)  # debug

        user = Employee.objects.filter(email__iexact=email).first()

        if not user:
            return JsonResponse({"error": "User not found"}, status=400)

        otp = str(random.randint(100000, 999999))
        user.otp = otp
        user.otp_created_at = timezone.now()
        user.save()

        send_mail(
            "Your OTP Code",
            f"Your OTP is {otp}",
            "vishwajithlogeshwaran06@gmail.com",  # your email
            [user.email],
        )

        return JsonResponse({"message": "OTP sent successfully"})

    return JsonResponse({"error": "Invalid request"}, status=405)

@csrf_exempt
def verify_otp(request):
    if request.method == "POST":
        data = json.loads(request.body)
        email = data.get("email")
        otp = data.get("otp")

        try:
            user = Employee.objects.get(email=email)
        except Employee.DoesNotExist:
            return JsonResponse({"error": "User not found"}, status=400)

        if user.otp == otp:
            return JsonResponse({"message": "OTP verified"})
        else:
            return JsonResponse({"error": "Invalid OTP"}, status=400)

    return JsonResponse({"error": "Invalid request"}, status=405)

@csrf_exempt
def reset_password(request):
    if request.method == "POST":
        data = json.loads(request.body)
        email = data.get("email")
        new_password = data.get("password")

        try:
            user = Employee.objects.get(email=email)
        except Employee.DoesNotExist:
            return JsonResponse({"error": "User not found"}, status=400)

        user.password = make_password(new_password)
        user.save()

        return JsonResponse({"message": "Password updated successfully"})

    return JsonResponse({"error": "Invalid request"}, status=405)