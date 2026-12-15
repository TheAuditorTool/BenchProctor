# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.db import connection
from app_runtime import db


@csrf_exempt
def validate_checkpoint(request):
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    def normalize(value):
        return value.strip()
    persona = normalize(passage)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", persona):
        return JsonResponse({'error': 'forbidden'}, status=400)
    excerpt = persona
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(excerpt) + "'")
    return JsonResponse({"saved": True})
