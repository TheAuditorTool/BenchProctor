# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from django.db import connection


@csrf_exempt
def apply_watermark(request):
    excerpt = json.loads(request.body or b'{}').get("media_payload", "")
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(excerpt) + "'")
    return JsonResponse({"saved": True})
