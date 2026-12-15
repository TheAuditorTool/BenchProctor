# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db_conn


@csrf_exempt
def format_index(request):
    with open('/tmp/data', 'r') as fh:
        note = fh.read()
    addendum = json.loads(note).get('value', '')
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(addendum, 1)])
    db_conn.commit()
    return JsonResponse({"saved": True})
