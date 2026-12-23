# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from app_runtime import db, db_conn


def create_returns(request):
    content = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:create_returns',)) or {'value': ''})['value']
    data = content if content else 'default'
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
    return JsonResponse({"saved": True})


def store_create_returns(request):
    segment_block = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:create_returns', segment_block))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("returns/create", create_returns, name="returns-create"),
    path("returns/create/draft", store_create_returns, name="returns-create-draft"),
]
