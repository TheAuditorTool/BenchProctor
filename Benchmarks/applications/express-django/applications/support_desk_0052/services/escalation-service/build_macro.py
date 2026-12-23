# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import json
from pydantic import create_model
from app_runtime import db_conn


@csrf_exempt
def build_macro(request):
    blurb = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    if blurb:
        inquiry = blurb
    else:
        inquiry = ''
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", inquiry):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(inquiry) + "'")
    return JsonResponse({"saved": True})
