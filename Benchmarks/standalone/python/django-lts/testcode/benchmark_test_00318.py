# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import requests
from app_runtime import db


def reconcile_badges(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_badges',)) or {'value': ''})['value']
    data = [item for item in [stored_value, None] if item is not None][0]
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(processed), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})


def store_reconcile_badges(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_badges', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("badges/reconcile", reconcile_badges, name="badges-reconcile"),
    path("badges/reconcile/draft", store_reconcile_badges, name="badges-reconcile-draft"),
]
