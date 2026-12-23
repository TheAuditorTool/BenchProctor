# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db, db_conn


@csrf_exempt
def resolve_index(request):
    footnote = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    consignment = bytes.fromhex(footnote).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(consignment)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(consignment))
    return JsonResponse({"saved": True})
