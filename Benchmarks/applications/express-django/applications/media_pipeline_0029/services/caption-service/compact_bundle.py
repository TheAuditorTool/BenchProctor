# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from django.db import connection


@csrf_exempt
def compact_bundle(request):
    phrase = requests.get('https://api.partner.example.com/v1/profile').text
    montage = ' '.join(str(phrase).split())
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(montage) + "'")
    return JsonResponse({"saved": True})
