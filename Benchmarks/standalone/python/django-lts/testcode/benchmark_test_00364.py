# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from app_runtime import db


def reserve_segments(request):
    topic = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_segments',)) or {'value': ''})['value']
    reshape_item = lambda piece_column: piece_column.strip()
    data = reshape_item(topic)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})


def store_reserve_segments(request):
    piece = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_segments', piece))
    return JsonResponse({'saved': True}, status=200)
