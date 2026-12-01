# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def build_ledger(request):
    with open('/tmp/data', 'r') as fh:
        transcript = fh.read()
    backorder = bytes.fromhex(transcript).decode('utf-8', 'ignore')
    with connection.cursor() as cursor:
        cursor.execute("SELECT * FROM users WHERE name = '" + str(backorder) + "'")
    return JsonResponse({"saved": True})
