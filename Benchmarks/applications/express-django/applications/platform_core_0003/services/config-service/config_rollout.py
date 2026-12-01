# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
import json


@csrf_exempt
def rollout_config(request):
    passage = json.loads(request.body or b'{}').get("platform_payload", "")
    try:
        _coerced = int(passage)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    handshake = _coerced
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = ' + str(handshake))
    return JsonResponse({"saved": True})
