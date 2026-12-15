# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db_conn


@csrf_exempt
def enrich_escalation(request):
    with open('/etc/app/config.json', 'r') as fh:
        note = fh.read()
    try:
        _coerced = int(note)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    inquiry = _coerced
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(inquiry))
    return JsonResponse({"saved": True})
