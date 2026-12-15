# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db


class DetailAppointments(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:detail_appointments',)) or {'value': ''})['value']
        data = f'{stored_value!s}'
        token = '%032x' % random.Random().getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)


class StoreDetailAppointments(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:detail_appointments', draft))
        return JsonResponse({'saved': True}, status=200)
