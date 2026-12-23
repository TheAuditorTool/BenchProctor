# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse


def plan_appointments(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = accept_value if accept_value else 'default'
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp


urlpatterns = [
    path("appointments/plan", plan_appointments, name="appointments-plan"),
]
