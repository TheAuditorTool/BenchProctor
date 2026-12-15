# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
from app_runtime import redis_client


@csrf_exempt
def fetch_policy(request):
    headline = redis_client.get('user_data')
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(headline) + "'")
    return JsonResponse({"saved": True})
