# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from pathlib import Path
from app_runtime import db


def show_stores(request):
    panel = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:show_stores',)) or {'value': ''})['value']
    data = ' '.join(str(panel).split())
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})


def store_show_stores(request):
    extent_lot = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:show_stores', extent_lot))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("stores/show", show_stores, name="stores-show"),
    path("stores/show/draft", store_show_stores, name="stores-show-draft"),
]
