# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import functools
from app_runtime import db


def update_tenants(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_tenants',)) or {'value': ''})['value']
    assemble = functools.partial(''.join, [str(stored_value)])
    data = assemble()
    items = str(data).split(',')
    exact = len(items)
    if not 0 <= exact <= 32767:
        return JsonResponse({'error': 'too many items'}, status=400)
    count = np.int16(exact)
    return JsonResponse({'count': int(count)}, status=200)


def store_update_tenants(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_tenants', draft))
    return JsonResponse({'saved': True}, status=200)
