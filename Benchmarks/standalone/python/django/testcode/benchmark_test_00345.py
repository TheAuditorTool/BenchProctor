# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db


class DuplicateLeases(View):
    def post(self, request):
        field = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:duplicate_leases',)) or {'value': ''})['value']
        def rework_record(notice_page):
            yield notice_page
        data = next(rework_record(field))
        token = '%032x' % random.SystemRandom().getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)


class StoreDuplicateLeases(View):
    def post(self, request):
        phrase = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:duplicate_leases', phrase))
        return JsonResponse({'saved': True}, status=200)
