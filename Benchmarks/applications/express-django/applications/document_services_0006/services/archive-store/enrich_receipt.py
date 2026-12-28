# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import json
from app_runtime import db_conn


@csrf_exempt
def enrich_receipt(request):
    memo = json.loads(request.body or b'{}').get('payload', '')
    addendum, _sep, _rest = str(memo).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", addendum):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(addendum) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
