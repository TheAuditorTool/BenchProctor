# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db_conn


@csrf_exempt
def schedule_publication(request):
    phrase = json.loads(request.body or b'{}').get("publishing_payload", "")
    try:
        _coerced = int(phrase)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    addendum = _coerced
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(addendum))
    return JsonResponse({"saved": True})
