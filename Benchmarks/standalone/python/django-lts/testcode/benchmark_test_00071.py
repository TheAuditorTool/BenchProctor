# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ctypes
from app_runtime import db


class CloseCredits(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_credits',)) or {'value': ''})['value']
        parts = str(stored_value).split(',')
        data = ' '.join(parts)
        requested = int(str(data))
        wrapped = ctypes.c_int32(requested + 1).value
        return JsonResponse({'wrapped': wrapped}, status=200)


class StoreCloseCredits(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_credits', draft))
        return JsonResponse({'saved': True}, status=200)
