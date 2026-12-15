# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def reconcile_header(request):
    synopsis = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parts = str(synopsis).split(',')
    montage = ' '.join(parts)
    db_conn.execute('SELECT * FROM users WHERE id = ?', (montage,))
    return JsonResponse({"saved": True})
