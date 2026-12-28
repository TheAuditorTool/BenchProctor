# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db


class DetailVehicles(View):
    def post(self, request):
        quote = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:detail_vehicles',)) or {'value': ''})['value']
        data = str(quote).replace('\x00', '')
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return JsonResponse({"saved": True})


class StoreDetailVehicles(View):
    def post(self, request):
        tile_field = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:detail_vehicles', tile_field))
        return JsonResponse({'saved': True}, status=200)
