# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def render_threshold(request):
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parts = str(transcript).split(',')
    persona = ' '.join(parts)
    db_conn.executemany("UPDATE users SET bio = '" + str(persona) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
