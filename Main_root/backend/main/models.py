from django.db import models

class Employee(models.Model):
    employee_id = models.CharField(max_length=20)
    username = models.CharField(max_length=100)
    email = models.EmailField()
    password = models.CharField(max_length=255)   # ✅ ADD THIS
    role = models.CharField(max_length=20, default="employee")  # ✅ ADD THIS
    mobile = models.CharField(max_length=15)
    designation = models.CharField(max_length=100)
    department = models.CharField(max_length=50)
    salary = models.IntegerField()
    join_date = models.DateField()

    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    radius = models.IntegerField(default=100)

     # models.py
    otp = models.CharField(max_length=6, null=True, blank=True)
    otp_created_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return self.username


class Work(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
        ('on_hold', 'On Hold'),
    ]
    
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='assigned_work')
    title = models.CharField(max_length=200)
    description = models.TextField()
    assigned_by = models.CharField(max_length=100)  # Admin username who assigned
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    priority = models.CharField(max_length=20, choices=[('low', 'Low'), ('medium', 'Medium'), ('high', 'High')], default='medium')
    deadline = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    remarks = models.TextField(blank=True)

    class Meta:
        ordering = ['-created_at']


    def __str__(self):
        return f"{self.title} - {self.employee.username}"
    
   
