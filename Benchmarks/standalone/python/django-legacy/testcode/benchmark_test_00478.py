# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from app_runtime import db


def hold_vehicles(request):
    posting = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:hold_vehicles',)) or {'value': ''})['value']
    data = '%s' % str(posting)
    sentence_panel = str(data).split(',')
    count = np.int16(0)
    for part in sentence_panel:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)


def store_hold_vehicles(request):
    clause = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:hold_vehicles', clause))
    return JsonResponse({'saved': True}, status=200)
