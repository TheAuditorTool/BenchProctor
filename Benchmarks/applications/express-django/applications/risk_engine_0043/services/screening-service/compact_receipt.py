# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def compact_receipt(request):
    notice = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    db_conn.executemany("UPDATE users SET bio = '" + str(notice) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
