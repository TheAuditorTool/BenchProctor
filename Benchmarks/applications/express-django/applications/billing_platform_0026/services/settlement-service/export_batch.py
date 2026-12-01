# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import re
from app_runtime import db


@csrf_exempt
def export_batch(request):
    subtitle = requests.get('https://api.partner.example.com/v1/profile').text
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    arrears = remittance
    db.execute('SELECT * FROM users ORDER BY ' + str(arrears))
    return JsonResponse({"saved": True})
