# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
import re


@csrf_exempt
def rotate_schedule(request):
    subtitle = request.COOKIES.get('session_token', '')
    def normalize(value):
        return value.strip()
    persona = normalize(subtitle)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    handshake = persona
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users ORDER BY ' + str(handshake))
    return JsonResponse({"saved": True})
