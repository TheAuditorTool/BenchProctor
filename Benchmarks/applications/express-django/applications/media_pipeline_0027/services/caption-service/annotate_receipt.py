# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db_conn


@csrf_exempt
def annotate_receipt(request):
    with open('/tmp/data', 'r') as fh:
        subject = fh.read()
    montage = bytes.fromhex(subject).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(montage)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY ' + str(montage) + ' LIMIT ?)', [(10,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
