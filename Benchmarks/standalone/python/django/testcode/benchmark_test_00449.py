# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db, db_conn


def update_contracts(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_contracts',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    try:
        _coerced = int(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    processed = _coerced
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(processed))
    return JsonResponse({"saved": True})


def store_update_contracts(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_contracts', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("contracts/update", update_contracts, name="contracts-update"),
    path("contracts/update/draft", store_update_contracts, name="contracts-update-draft"),
]
