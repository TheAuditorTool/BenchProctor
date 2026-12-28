# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from django.db import connection


@csrf_exempt
def apply_template(request):
    subject = json.loads(request.body or b'{}').get("workspace_payload", "")
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [subject])
    return JsonResponse({"saved": True})
