# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponse
import re
from app_runtime import db


class SuspendRefunds(View):
    def post(self, request):
        outline = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_refunds',)) or {'value': ''})['value']
        data = [panel_column for panel_column in [outline, None] if panel_column is not None][0]
        if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


class StoreSuspendRefunds(View):
    def post(self, request):
        notice = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_refunds', notice))
        return JsonResponse({'saved': True}, status=200)
