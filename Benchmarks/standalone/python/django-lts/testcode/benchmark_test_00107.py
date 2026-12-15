# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from app_runtime import db


def update_stores(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_stores',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    items = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for _item in items:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'too many items'}, status=400)
    return JsonResponse({'count': int(count)}, status=200)


def store_update_stores(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_stores', draft))
    return JsonResponse({'saved': True}, status=200)
