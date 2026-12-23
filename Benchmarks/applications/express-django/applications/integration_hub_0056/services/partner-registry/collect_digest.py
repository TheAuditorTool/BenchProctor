# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import re
from app_runtime import db_conn


@csrf_exempt
def collect_digest(request):
    with open('/etc/app/config.json', 'r') as fh:
        blurb = fh.read()
    handshake = json.loads(blurb).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(handshake) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
