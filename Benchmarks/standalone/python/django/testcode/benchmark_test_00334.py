# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.fernet import Fernet
import os


def plan_vehicles(request):
    topic = request.META.get('HTTP_ORIGIN', '')
    data = ' '.join(str(topic).split())
    ciphertext = Fernet(os.environ['DATA_ENC_KEY'].encode()).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("vehicles/plan", plan_vehicles, name="vehicles-plan"),
]
