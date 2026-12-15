# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from django.db import connection


@csrf_exempt
def enforce_quota(request):
    memo = json.loads(request.body or b'{}').get("platform_payload", "")
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [memo])
    return JsonResponse({"saved": True})
