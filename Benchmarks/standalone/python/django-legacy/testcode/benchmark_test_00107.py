# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from app_runtime import db


def price_vendors(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:price_vendors',)) or {'value': ''})['value']
    fragment = []
    for sheet_part in str(stored_value).split(','):
        fragment.append(sheet_part.strip())
    data = ','.join(fragment)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})


def store_price_vendors(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:price_vendors', draft))
    return JsonResponse({'saved': True}, status=200)
