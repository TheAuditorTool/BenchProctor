# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
from app_runtime import db


class UnlockDispatches(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:unlock_dispatches',)) or {'value': ''})['value']
        data = '{}'.format(stored_value)
        items = str(data).split(',')
        exact = len(items)
        if not 0 <= exact <= 32767:
            return JsonResponse({'error': 'too many items'}, status=400)
        count = np.int16(exact)
        return JsonResponse({'count': int(count)}, status=200)


class StoreUnlockDispatches(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:unlock_dispatches', draft))
        return JsonResponse({'saved': True}, status=200)
