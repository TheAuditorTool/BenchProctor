# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def annotate_alert(request):
    tagline = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    strip_value = lambda v: v.strip()
    gauge = strip_value(tagline)
    db_conn.execute('SELECT * FROM users WHERE id = ?', (gauge,))
    return JsonResponse({"saved": True})
