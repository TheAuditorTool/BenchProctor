# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
from app_runtime import db


def update_installments(request):
    sheet = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_installments',)) or {'value': ''})['value']
    data = sheet if sheet else 'default'
    subprocess.run(['echo', data], shell=False)
    return JsonResponse({"saved": True})


def store_update_installments(request):
    card_page = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_installments', card_page))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("installments/update", update_installments, name="installments-update"),
    path("installments/update/draft", store_update_installments, name="installments-update-draft"),
]
