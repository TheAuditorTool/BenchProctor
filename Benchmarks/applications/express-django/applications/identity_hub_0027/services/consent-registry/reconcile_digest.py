# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def reconcile_digest(request):
    subtitle = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    reader = make_reader(subtitle)
    persona = reader()
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(persona) + "'")
    return JsonResponse({"saved": True})
