# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import db_conn


@csrf_exempt
def annotate_summary(request):
    notice = os.environ.get('RISK_INPUT_0042', '')
    parts = []
    for token in str(notice).split(','):
        parts.append(token.strip())
    verdict = ','.join(parts)
    try:
        verdict = int(verdict)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(verdict), [()])
    db_conn.commit()
    return JsonResponse({"saved": True})
