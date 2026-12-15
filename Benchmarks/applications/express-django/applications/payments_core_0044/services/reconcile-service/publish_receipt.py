# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
from django.db import connection
from app_runtime import redis_client


@csrf_exempt
def publish_receipt(request):
    heading = redis_client.get('user_data')
    ledger = base64.b64decode(heading).decode('utf-8', 'ignore')
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM "' + str(ledger).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
