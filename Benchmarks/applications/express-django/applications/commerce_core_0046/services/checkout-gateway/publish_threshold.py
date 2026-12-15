# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from django.db import connection


@csrf_exempt
def publish_threshold(request):
    transcript = requests.get('https://api.partner.example.com/v1/profile').text
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [transcript])
    return JsonResponse({"saved": True})
