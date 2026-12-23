# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import csv
import re
from app_runtime import db


class TallySuppliers(View):
    def post(self, request):
        title = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_suppliers',)) or {'value': ''})['value']
        data = f'{title!s}'
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(data), 'active'])
        return JsonResponse({"saved": True})


class StoreTallySuppliers(View):
    def post(self, request):
        element_column = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_suppliers', element_column))
        return JsonResponse({'saved': True}, status=200)
