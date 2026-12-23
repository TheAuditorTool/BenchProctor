# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db, db_conn


@csrf_exempt
def compact_index(request):
    preface = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", preface):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(preface) + "'")
    return JsonResponse({"saved": True})
