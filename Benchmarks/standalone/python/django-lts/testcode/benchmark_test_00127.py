# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
from app_runtime import db_conn


def create_timesheets(request):
    slot = json.loads(request.body or b'{}').get('payload', '')
    data = str(slot).replace('\x00', '')
    requested = request.GET.get('view', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True, "view": requested})
