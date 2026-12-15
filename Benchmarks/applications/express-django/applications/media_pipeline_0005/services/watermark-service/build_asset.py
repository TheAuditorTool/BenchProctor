# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import re
from pydantic import create_model
from app_runtime import db_conn


@csrf_exempt
def build_asset(request):
    footnote = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    montage = ' '.join(str(footnote).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(montage)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    rendition = montage
    db_conn.executemany('UPDATE users SET ' + str(rendition) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
