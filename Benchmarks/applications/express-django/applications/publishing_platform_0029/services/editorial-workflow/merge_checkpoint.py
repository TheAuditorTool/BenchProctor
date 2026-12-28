# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
from app_runtime import redis_client


@csrf_exempt
def merge_checkpoint(request):
    tagline = redis_client.get('user_data')
    byline = ' '.join(str(tagline).split())
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [byline])
    return JsonResponse({"saved": True})
