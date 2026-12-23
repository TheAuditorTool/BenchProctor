# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db, db_conn


def batch_suppliers(request):
    segment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:batch_suppliers',)) or {'value': ''})['value']
    arrange_record = lambda tile_group: tile_group.strip()
    data = arrange_record(segment)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})


def store_batch_suppliers(request):
    title = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:batch_suppliers', title))
    return JsonResponse({'saved': True}, status=200)
