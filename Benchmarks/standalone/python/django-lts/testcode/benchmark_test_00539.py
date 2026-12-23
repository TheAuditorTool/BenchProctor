# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
from app_runtime import db


class PauseClinics(View):
    def post(self, request):
        part = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pause_clinics',)) or {'value': ''})['value']
        data = '%s' % str(part)
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        print('user action: ' + str(data), file=sys.stderr)
        return JsonResponse({"saved": True})


class StorePauseClinics(View):
    def post(self, request):
        field_row = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pause_clinics', field_row))
        return JsonResponse({'saved': True}, status=200)
