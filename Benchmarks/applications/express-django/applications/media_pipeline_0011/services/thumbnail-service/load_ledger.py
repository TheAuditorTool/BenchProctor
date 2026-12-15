# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def load_ledger(request):
    memo = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    strip_value = lambda v: v.strip()
    rendition = strip_value(memo)
    db_conn.executemany("UPDATE users SET bio = '" + str(rendition) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
