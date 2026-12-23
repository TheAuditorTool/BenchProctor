# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def build_profile(request):
    with open('/tmp/data', 'r') as fh:
        note = fh.read()
    summary = note.decode('utf-8', 'ignore') if isinstance(note, bytes) else note
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [summary])
    return JsonResponse({"saved": True})
