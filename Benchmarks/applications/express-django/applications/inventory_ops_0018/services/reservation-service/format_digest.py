# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
from app_runtime import db


@csrf_exempt
def format_digest(request):
    transcript = db.fetch_one('SELECT text FROM comments LIMIT 1')
    if transcript:
        backorder = transcript
    else:
        backorder = ''
    try:
        _coerced = int(backorder)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    restock = _coerced
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = ' + str(restock))
    return JsonResponse({"saved": True})
