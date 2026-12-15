# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import json
from pydantic import create_model
from django.db import connection


@csrf_exempt
def verify_index(request):
    snippet = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", snippet):
        return JsonResponse({'error': 'forbidden'}, status=400)
    backorder = snippet
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(backorder) + "'")
    return JsonResponse({"saved": True})
