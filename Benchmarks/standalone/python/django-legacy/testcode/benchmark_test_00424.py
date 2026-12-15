# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
from app_runtime import db


class FinalizePledges(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:finalize_pledges',)) or {'value': ''})['value']
        data = [item for item in [stored_value, None] if item is not None][0]
        digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)


class StoreFinalizePledges(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:finalize_pledges', draft))
        return JsonResponse({'saved': True}, status=200)
