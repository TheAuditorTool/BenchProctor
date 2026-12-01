# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
import os


@csrf_exempt
def audit_bundle(request):
    passage = os.environ.get('SHIPPING_INPUT_0041', '')
    parcel = passage if passage else 'default'
    try:
        _coerced = int(parcel)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    consignment = _coerced
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = ' + str(consignment))
    return JsonResponse({"saved": True})
