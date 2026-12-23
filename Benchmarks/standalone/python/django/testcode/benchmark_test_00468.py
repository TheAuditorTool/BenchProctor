# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db, db_conn


class SettleProducts(View):
    def post(self, request):
        segment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_products',)) or {'value': ''})['value']
        resolve_unit = lambda detail_part: detail_part.strip()
        data = resolve_unit(segment)
        db_conn.execute('SELECT * FROM users WHERE id = ?', (data,))
        return JsonResponse({"saved": True})


class StoreSettleProducts(View):
    def post(self, request):
        outline = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_products', outline))
        return JsonResponse({'saved': True}, status=200)
