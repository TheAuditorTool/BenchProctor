# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db_conn


@csrf_exempt
def export_snapshot(request):
    heading = request.META.get('HTTP_X_FORWARDED_HOST', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    strip_value = lambda v: v.strip()
    grievance = strip_value(heading)
    try:
        _coerced = int(grievance)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    verdict = _coerced
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(verdict))
    return JsonResponse({"saved": True})
