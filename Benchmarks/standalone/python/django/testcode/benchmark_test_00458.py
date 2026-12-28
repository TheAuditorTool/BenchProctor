# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import yaml
from app_runtime import db


class PinLeads(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pin_leads',)) or {'value': ''})['value']
        if stored_value:
            data = stored_value
        else:
            data = ''
        cell = [sample_strip for sample_strip in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
        return JsonResponse({'documents': len(cell)}, status=200)


class StorePinLeads(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pin_leads', draft))
        return JsonResponse({'saved': True}, status=200)
