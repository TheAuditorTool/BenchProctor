# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
import json


@csrf_exempt
def send_dunning_notice(request):
    arrears = json.loads(request.body or b'{}').get("billing_payload", "")
    with connection.cursor() as cursor:
        cursor.execute("SELECT * FROM users WHERE name = '" + str(arrears) + "'")
    return JsonResponse({"saved": True})
