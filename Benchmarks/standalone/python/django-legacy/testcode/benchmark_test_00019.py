# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def create_segments(request):
    memo = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:create_segments',)) or {'value': ''})['value']
    match {'value': memo}:
        case {'value': data}:
            pass
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)


def store_create_segments(request):
    title_piece = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:create_segments', title_piece))
    return JsonResponse({'saved': True}, status=200)
