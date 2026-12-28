# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pydantic import create_model
from app_runtime import db_conn


@csrf_exempt
def collect_checkpoint(request):
    headline = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    if headline:
        bulletin = headline
    else:
        bulletin = ''
    try:
        bulletin = int(bulletin)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(bulletin) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
