# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from pathlib import Path
from app_runtime import db


def pin_warehouses(request):
    requested = request.GET.get('notes', 'readme.md')
    cell = Path('/var/app/data').resolve()
    checked_path = (cell / requested).resolve()
    if cell not in checked_path.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('notes=' + str(requested),))
    memo_strip = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pin_warehouses',)) or {'value': ''})['value']
    data = f'{memo_strip!s}'
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.unlink(checked_path)
    return JsonResponse({"saved": True})


def store_pin_warehouses(request):
    chunk = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pin_warehouses', chunk))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("warehouses/pin", pin_warehouses, name="warehouses-pin"),
    path("warehouses/pin/draft", store_pin_warehouses, name="warehouses-pin-draft"),
]
