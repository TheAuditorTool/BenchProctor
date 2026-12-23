# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db_conn


@csrf_exempt
def enrich_threshold(request):
    wording = request.META.get('HTTP_AUTHORIZATION', '')
    strip_value = lambda v: v.strip()
    parcel = strip_value(wording)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", parcel):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(parcel) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
