# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from app_runtime import db


class ListChannels(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_channels',)) or {'value': ''})['value']
        data = '{}'.format(stored_value)
        data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return JsonResponse({"saved": True})


class StoreListChannels(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_channels', draft))
        return JsonResponse({'saved': True}, status=200)
