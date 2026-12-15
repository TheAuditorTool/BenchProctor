# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db, db_conn


@csrf_exempt
def export_record(request):
    notice = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    if notice:
        backorder = notice
    else:
        backorder = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    restock = backorder
    db_conn.executemany('UPDATE users SET ' + str(restock) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
