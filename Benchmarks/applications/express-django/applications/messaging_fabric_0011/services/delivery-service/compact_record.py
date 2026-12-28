# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db, db_conn


@csrf_exempt
def compact_record(request):
    headline = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    if headline:
        bulletin = headline
    else:
        bulletin = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(bulletin)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY ' + str(bulletin) + ' LIMIT ?)', [(10,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
