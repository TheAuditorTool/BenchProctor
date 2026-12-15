# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
from pydantic import create_model
from django.db import connection


@csrf_exempt
def publish_ledger(request):
    note = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    montage, _sep, _rest = str(note).partition('\x00')
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [montage])
    return JsonResponse({"saved": True})
