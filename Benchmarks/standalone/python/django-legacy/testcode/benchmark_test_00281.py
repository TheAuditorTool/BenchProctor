# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
from app_runtime import db


def notify_surveys(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:notify_surveys',)) or {'value': ''})['value']
    data = stored_value if stored_value else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    os.unlink('/var/app/data/' + str(processed))
    return JsonResponse({"saved": True})


def store_notify_surveys(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:notify_surveys', draft))
    return JsonResponse({'saved': True}, status=200)
