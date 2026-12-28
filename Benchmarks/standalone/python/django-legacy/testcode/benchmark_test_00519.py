# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys
from app_runtime import db


def estimate_allocations(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_allocations',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})


def store_estimate_allocations(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_allocations', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("allocations/estimate", estimate_allocations, name="allocations-estimate"),
    path("allocations/estimate/draft", store_estimate_allocations, name="allocations-estimate-draft"),
]
