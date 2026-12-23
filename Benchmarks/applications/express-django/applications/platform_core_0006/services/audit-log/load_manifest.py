# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
from app_runtime import db


@csrf_exempt
def load_manifest(request):
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    handshake = bytes.fromhex(transcript).decode('utf-8', 'ignore')
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [handshake])
    return JsonResponse({"saved": True})
