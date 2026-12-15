# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.db import connection
from app_runtime import db


@csrf_exempt
def fetch_ledger(request):
    notice = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    persona = str(notice).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subject = persona
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM users ORDER BY ' + str(subject))
    return JsonResponse({"saved": True})
