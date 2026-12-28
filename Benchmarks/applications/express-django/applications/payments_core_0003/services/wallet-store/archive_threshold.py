# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from django.db import connection


@csrf_exempt
def archive_threshold(request):
    notice = requests.get('https://api.partner.example.com/v1/profile').text
    if notice:
        remittance = notice
    else:
        remittance = ''
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [remittance])
    return JsonResponse({"saved": True})
