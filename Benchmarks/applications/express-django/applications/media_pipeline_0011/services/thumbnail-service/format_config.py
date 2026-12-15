# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
from app_runtime import redis_client


@csrf_exempt
def format_config(request):
    memo = redis_client.get('user_data')
    rendition, _sep, _rest = str(memo).partition('\x00')
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [rendition])
    return JsonResponse({"saved": True})
