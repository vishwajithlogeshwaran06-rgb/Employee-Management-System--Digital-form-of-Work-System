# from django.contrib import admin
# from django.urls import path
# from django.http import HttpResponse
# from .views import (
#     register, login_view, google_login, get_all_employees, get_employee,
#     create_work, get_employee_work, get_all_work, update_work_status, delete_work, create_employee
# )

# # Home page
# def home(request):
#     return HttpResponse("Server is running ✅")

# urlpatterns = [
#     path('', home),
#     path('admin/', admin.site.urls),

#     # Auth
#     path('api/register/', register),
#     path('api/login/', login_view),
#     path('api/google-login/', google_login),

#     # Employee
#     path('api/employees/', get_all_employees),
#     path('api/employee/<int:employee_id>/', get_employee),
#     path('api/employee/create/', create_employee),

#     # Work
#     path('api/work/create/', create_work),
#     path('api/work/employee/<int:employee_id>/', get_employee_work),
#     path('api/work/all/', get_all_work),
#     path('api/work/update/<int:work_id>/', update_work_status),
#     path('api/work/delete/<int:work_id>/', delete_work),
# # 
# from django.urls import include, path
# from .views import *

# urlpatterns = [
#     path('employees/', get_all_employees),
#     path('employee/<int:employee_id>/', get_employee),
#     path('employee/create/', create_employee),

#     path('register/', register),
#     path('login/', login_view),

#     path('work/create/', create_work),
#     path('work/all/', get_all_work),
# ]
# path('api/send-otp/', send_otp),
# path('api/verify-otp/', verify_otp),
# path('api/reset-password/', reset_password),

# from django.views.generic import TemplateView

# urlpatterns = [
#     path('', TemplateView.as_view(template_name='firstpage.html')),
#     path('admin/', admin.site.urls),
#     path('api/', include('main.urls')),
# ]



from django.urls import path
from .views import *

urlpatterns = [
    # Auth
    path('register/', register),
    path('login/', login_view),

    # Employees
    path('employees/', get_all_employees),
    path('employee/<int:employee_id>/', get_employee),
    path('employee/create/', create_employee),

    # Work
    path('work/create/', create_work),
    path('work/all/', get_all_work),

    # OTP
    path('send-otp/', send_otp),
    path('verify-otp/', verify_otp),
    path('reset-password/', reset_password),
]