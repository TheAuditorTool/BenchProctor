# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def merge_summary(request):
    blurb = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    handshake = '%s' % (blurb,)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(handshake) + "'")
    return JsonResponse({"saved": True})
