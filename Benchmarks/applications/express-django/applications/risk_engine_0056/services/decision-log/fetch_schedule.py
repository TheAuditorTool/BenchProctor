# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db_conn


@csrf_exempt
def fetch_schedule(request):
    with open('/tmp/data', 'r') as fh:
        tagline = fh.read()
    grievance = json.loads(tagline).get('value', '')
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(grievance, 1)])
    db_conn.commit()
    return JsonResponse({"saved": True})
