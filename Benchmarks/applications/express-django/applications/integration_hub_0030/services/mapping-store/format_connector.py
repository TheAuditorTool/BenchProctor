# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def format_connector(request):
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    strip_value = lambda v: v.strip()
    handshake = strip_value(phrase)
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': handshake, 'id': 1}])
    db_conn.commit()
    return JsonResponse({"saved": True})
