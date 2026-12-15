# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db_conn


def lock_grants(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    parts = str(json_value).split(',')
    data = ' '.join(parts)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})
