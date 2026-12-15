# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
from app_runtime import db


def pause_warehouses(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pause_warehouses',)) or {'value': ''})['value']
    data = '%s' % (stored_value,)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})


def store_pause_warehouses(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pause_warehouses', draft))
    return JsonResponse({'saved': True}, status=200)
