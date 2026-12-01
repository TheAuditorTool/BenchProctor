# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
import json


@csrf_exempt
def publish_message(request):
    tagline = json.loads(request.body or b'{}').get("messaging_payload", "")
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM "' + str(tagline).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
