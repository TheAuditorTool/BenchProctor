# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
from app_runtime import db


@csrf_exempt
def summarize_index(request):
    quotation = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    strip_value = lambda v: v.strip()
    remittance = strip_value(quotation)
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [remittance])
    return JsonResponse({"saved": True})
