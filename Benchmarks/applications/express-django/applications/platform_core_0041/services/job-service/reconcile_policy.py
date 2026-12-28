# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db_conn


@csrf_exempt
def reconcile_policy(request):
    passage = request.META.get('HTTP_AUTHORIZATION', '')
    persona = bytes.fromhex(passage).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", persona):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(persona) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
