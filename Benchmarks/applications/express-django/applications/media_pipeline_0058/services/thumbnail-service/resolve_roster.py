# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def resolve_roster(request):
    memo = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    def normalize(value):
        return value.strip()
    rendition = normalize(memo)
    try:
        rendition = int(rendition)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(rendition) + "'")
    return JsonResponse({"saved": True})
