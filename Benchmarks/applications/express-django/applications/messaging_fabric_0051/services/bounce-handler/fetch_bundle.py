# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
from django.db import connection


@csrf_exempt
def fetch_bundle(request):
    with open('/tmp/data', 'r') as fh:
        caption = fh.read()
    bulletin = base64.b64decode(caption).decode('utf-8', 'ignore')
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM "' + str(bulletin).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
