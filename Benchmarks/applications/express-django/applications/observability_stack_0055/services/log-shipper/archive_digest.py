# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import db_conn


@csrf_exempt
def archive_digest(request):
    notice = os.environ.get('TELEMETRY_INPUT_0055', '')
    parts = []
    for token in str(notice).split(','):
        parts.append(token.strip())
    gauge = ','.join(parts)
    try:
        _coerced = int(gauge)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    cohort = _coerced
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(cohort), [()])
    db_conn.commit()
    return JsonResponse({"saved": True})
