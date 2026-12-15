# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from app_runtime import db


def update_workorders(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_workorders',)) or {'value': ''})['value']
    pending = list(str(stored_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    digest = hashlib.new('sha3_256', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


def store_update_workorders(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_workorders', draft))
    return JsonResponse({'saved': True}, status=200)
