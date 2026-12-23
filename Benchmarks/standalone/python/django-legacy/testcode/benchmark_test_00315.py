# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
from app_runtime import db


def activate_expenses(request):
    chunk = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:activate_expenses',)) or {'value': ''})['value']
    data = [item for item in [chunk, None] if item is not None][0]
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


def store_activate_expenses(request):
    entry_unit = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:activate_expenses', entry_unit))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("expenses/activate", activate_expenses, name="expenses-activate"),
    path("expenses/activate/draft", store_activate_expenses, name="expenses-activate-draft"),
]
