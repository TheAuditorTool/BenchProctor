# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def render_report(request):
    caption = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    subject = ' '.join(str(caption).split())
    db_conn.execute('SELECT * FROM users WHERE id = ?', (subject,))
    return JsonResponse({"saved": True})
