# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import json
from pydantic import create_model
from app_runtime import db_conn


@csrf_exempt
def fetch_schedule(request):
    synopsis = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    parts = str(synopsis).split(',')
    byline = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", byline):
        return JsonResponse({'error': 'forbidden'}, status=400)
    addendum = byline
    db_conn.executemany("UPDATE users SET bio = '" + str(addendum) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
