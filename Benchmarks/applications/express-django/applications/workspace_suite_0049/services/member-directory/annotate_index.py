# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
import re
from app_runtime import db


@csrf_exempt
def annotate_index(request):
    synopsis = db.fetch_one('SELECT text FROM comments LIMIT 1')
    transcript, _sep, _rest = str(synopsis).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", transcript):
        return JsonResponse({'error': 'forbidden'}, status=400)
    footnote = transcript
    with connection.cursor() as cursor:
        cursor.execute("SELECT * FROM users WHERE name = '" + str(footnote) + "'")
    return JsonResponse({"saved": True})
