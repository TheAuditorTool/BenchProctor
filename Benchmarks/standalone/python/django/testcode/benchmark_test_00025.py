# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponse
import functools
from app_runtime import db


class SettleReservations(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_reservations',)) or {'value': ''})['value']
        assemble = functools.partial(''.join, [str(stored_value)])
        data = assemble()
        destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        processed = destinations.get(str(data), '/')
        return HttpResponse(status=302, headers={'Location': str(processed)})


class StoreSettleReservations(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_reservations', draft))
        return JsonResponse({'saved': True}, status=200)
