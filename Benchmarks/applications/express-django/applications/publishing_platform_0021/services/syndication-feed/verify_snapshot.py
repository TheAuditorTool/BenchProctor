# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db, db_conn


@csrf_exempt
def verify_snapshot(request):
    preface = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    strip_value = lambda v: v.strip()
    byline = strip_value(preface)
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(byline))
    return JsonResponse({"saved": True})
