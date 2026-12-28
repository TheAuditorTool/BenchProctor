# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import re
from app_runtime import db_conn


@csrf_exempt
def rotate_config(request):
    with open('/etc/app/config.json', 'r') as fh:
        passage = fh.read()
    heading = json.loads(passage).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", heading):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(heading) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
