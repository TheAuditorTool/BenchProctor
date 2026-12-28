# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db_conn, redis_client


@csrf_exempt
def normalize_trace(request):
    heading = redis_client.get('user_data')
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    cohort = ','.join(parts)
    db_conn.execute('SELECT * FROM users WHERE id = ?', (cohort,))
    return JsonResponse({"saved": True})
