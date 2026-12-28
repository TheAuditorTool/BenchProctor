# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
from django.db import connection


@csrf_exempt
def normalize_ledger(request):
    with open('/tmp/data', 'r') as fh:
        note = fh.read()
    footnote = base64.b64decode(note).decode('utf-8', 'ignore')
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [footnote])
    return JsonResponse({"saved": True})
