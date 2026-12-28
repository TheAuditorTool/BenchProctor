# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
from app_runtime import db


logging.basicConfig(level=logging.INFO)

def close_menus(request):
    snapshot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_menus',)) or {'value': ''})['value']
    arrange_page = lambda detail_unit: detail_unit.strip()
    data = arrange_page(snapshot)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})


def store_close_menus(request):
    fragment = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_menus', fragment))
    return JsonResponse({'saved': True}, status=200)
