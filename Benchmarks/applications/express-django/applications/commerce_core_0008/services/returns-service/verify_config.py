# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.db import connection
from app_runtime import db


@csrf_exempt
def verify_config(request):
    snippet = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    voucher, _sep, _rest = str(snippet).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(voucher)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM users ORDER BY ' + str(voucher))
    return JsonResponse({"saved": True})
