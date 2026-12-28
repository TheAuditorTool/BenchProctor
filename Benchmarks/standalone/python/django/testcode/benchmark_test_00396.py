# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re
import json
from app_runtime import db


def suspend_orders(request):
    extent = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    outline_batch = 'json' if str(extent).lstrip().startswith('{') else 'text'
    match outline_batch:
        case 'json':
            data = str(extent).strip()
        case _:
            data = str(extent)
    requested = request.GET.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
