# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ctypes
from app_runtime import db


class BatchGuests(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:batch_guests',)) or {'value': ''})['value']
        count = int(str(stored_value))
        exact = count * 64
        if not 0 <= exact <= 4294967295:
            return JsonResponse({'error': 'record count too large'}, status=400)
        records = ctypes.create_string_buffer(exact)
        return JsonResponse({'allocated': len(records)}, status=200)


class StoreBatchGuests(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:batch_guests', draft))
        return JsonResponse({'saved': True}, status=200)
