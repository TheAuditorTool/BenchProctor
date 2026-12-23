# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from django.db import connection


@csrf_exempt
def fetch_report(request):
    passage = json.loads(request.body or b'{}').get('payload', '')
    def normalize(value):
        return value.strip()
    verdict = normalize(passage)
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [verdict])
    return JsonResponse({"saved": True})
