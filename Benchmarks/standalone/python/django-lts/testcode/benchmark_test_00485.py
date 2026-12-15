# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db, db_conn


def estimate_receipts(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_receipts',)) or {'value': ''})['value']
    db_conn.executemany('UPDATE "' + str(stored_value).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return JsonResponse({"saved": True})


def store_estimate_receipts(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_receipts', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("receipts/estimate", estimate_receipts, name="receipts-estimate"),
    path("receipts/estimate/draft", store_estimate_receipts, name="receipts-estimate-draft"),
]
