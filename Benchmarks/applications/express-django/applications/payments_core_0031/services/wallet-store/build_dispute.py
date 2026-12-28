# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from django.db import connection


@csrf_exempt
def build_dispute(request):
    notice = json.loads(request.body or b'{}').get('payload', '')
    disbursement = notice if notice else 'default'
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [disbursement])
    return JsonResponse({"saved": True})
