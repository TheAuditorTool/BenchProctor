# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from django.db import connection


@csrf_exempt
def format_snapshot(request):
    preface = json.loads(request.body or b'{}').get('payload', '')
    strip_value = lambda v: v.strip()
    addendum = strip_value(preface)
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [addendum])
    return JsonResponse({"saved": True})
