# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import re
from app_runtime import db_conn


def suspend_channels(request):
    listing = json.loads(request.body or b'{}').get('payload', '')
    data = str(listing).replace('\x00', '')
    requested = request.GET.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True, "direction": requested})
