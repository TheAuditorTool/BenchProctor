# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def audit_receipt(request):
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')
    reader = make_reader(passage)
    persona = reader()
    with connection.cursor() as cursor:
        cursor.execute("SELECT * FROM users WHERE name = '" + str(persona) + "'")
    return JsonResponse({"saved": True})
