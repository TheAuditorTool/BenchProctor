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
def load_batch(request):
    passage = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    reader = make_reader(passage)
    grievance = reader()
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [grievance])
    return JsonResponse({"saved": True})
