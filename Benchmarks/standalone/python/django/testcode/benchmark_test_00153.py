# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
from app_runtime import db


def resume_units(request):
    row = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:resume_units',)) or {'value': ''})['value']
    data = f'{row!s}'
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True})


def store_resume_units(request):
    sheet_line = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:resume_units', sheet_line))
    return JsonResponse({'saved': True}, status=200)
