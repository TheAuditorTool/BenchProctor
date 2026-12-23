# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def prune_ledger(request):
    with open('/tmp/data', 'r') as fh:
        transcript = fh.read()
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [transcript])
    return JsonResponse({"saved": True})
