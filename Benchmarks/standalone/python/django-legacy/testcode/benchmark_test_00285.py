# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from app_runtime import db


def list_menus(request):
    block = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:list_menus',)) or {'value': ''})['value']
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", block):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['data'] = str(block)
    return JsonResponse({"saved": True})


def store_list_menus(request):
    chunk_slip = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:list_menus', chunk_slip))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("menus/list", list_menus, name="menus-list"),
    path("menus/list/draft", store_list_menus, name="menus-list-draft"),
]
