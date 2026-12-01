# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
import json


@csrf_exempt
def cut_release(request):
    heading = json.loads(request.body or b'{}').get("delivery_payload", "")
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [heading])
    return JsonResponse({"saved": True})
