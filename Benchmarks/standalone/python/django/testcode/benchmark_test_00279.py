# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
from app_runtime import db


class RateLeads(View):
    def post(self, request):
        item = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rate_leads',)) or {'value': ''})['value']
        data = item if item else 'default'
        subprocess.run('echo ' + str(data), shell=True)
        return JsonResponse({"saved": True})


class StoreRateLeads(View):
    def post(self, request):
        part_entry = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rate_leads', part_entry))
        return JsonResponse({'saved': True}, status=200)
