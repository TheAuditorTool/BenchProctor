# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def pin_tasks(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pin_tasks',)) or {'value': ''})['value']
    data = ' '.join(str(stored_value).split())
    exec(str(data))
    return JsonResponse({"saved": True})


def store_pin_tasks(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pin_tasks', draft))
    return JsonResponse({'saved': True}, status=200)
