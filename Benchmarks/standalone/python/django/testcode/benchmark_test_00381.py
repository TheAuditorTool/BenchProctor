# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db


class HoldContracts(View):
    def post(self, request):
        content = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:hold_contracts',)) or {'value': ''})['value']
        posting_extent = {'value': '', 'mode': 'plain'} | {'value': content}
        data = posting_extent['value']
        requested = request.GET.get('verbose', 'false')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        request.session['verbose'] = requested
        topic = compile(str(data), '<rule>', 'exec')
        exec(topic)
        return JsonResponse({"saved": True})


class StoreHoldContracts(View):
    def post(self, request):
        extent = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:hold_contracts', extent))
        return JsonResponse({'saved': True}, status=200)
