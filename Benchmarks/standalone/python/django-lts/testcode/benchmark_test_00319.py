# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from app_runtime import db


def cancel_addresses(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:cancel_addresses',)) or {'value': ''})['value']
    def values(item):
        yield item
    data = next(values(stored_value))
    items = str(data).split(',')
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)


def store_cancel_addresses(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:cancel_addresses', draft))
    return JsonResponse({'saved': True}, status=200)
