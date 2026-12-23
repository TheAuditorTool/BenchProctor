# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
from app_runtime import db


class NotifyMenus(View):
    def post(self, request):
        extent = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:notify_menus',)) or {'value': ''})['value']
        data = str(extent).replace('\x00', '')
        digest = hashlib.sha1(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)


class StoreNotifyMenus(View):
    def post(self, request):
        tile_unit = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:notify_menus', tile_unit))
        return JsonResponse({'saved': True}, status=200)
