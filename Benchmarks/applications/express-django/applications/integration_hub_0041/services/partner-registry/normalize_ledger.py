# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
from app_runtime import db


@csrf_exempt
def normalize_ledger(request):
    synopsis = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    strip_value = lambda v: v.strip()
    handshake = strip_value(synopsis)
    try:
        _coerced = int(handshake)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    note = _coerced
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM users WHERE id = ' + str(note))
    return JsonResponse({"saved": True})
