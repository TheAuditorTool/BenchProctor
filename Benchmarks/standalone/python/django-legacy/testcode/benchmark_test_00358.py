# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from app_runtime import db


def confirm_collections(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:confirm_collections',)) or {'value': ''})['value']
    parts = str(stored_value).split(',')
    data = ' '.join(parts)
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})


def store_confirm_collections(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:confirm_collections', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("collections/confirm", confirm_collections, name="collections-confirm"),
    path("collections/confirm/draft", store_confirm_collections, name="collections-confirm-draft"),
]
