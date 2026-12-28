# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import re
from app_runtime import db_conn


@csrf_exempt
def compose_template(request):
    memo = json.loads(request.body or b'{}').get("messaging_payload", "")
    if not re.fullmatch("^(asc|desc|name|created)$", str(memo)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(memo))
    return JsonResponse({"saved": True})
