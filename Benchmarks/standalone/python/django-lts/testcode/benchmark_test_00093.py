# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from app_runtime import db, db_conn


def reschedule_registrations(request):
    slot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_registrations',)) or {'value': ''})['value']
    data = slot if slot else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
    return JsonResponse({"saved": True})


def store_reschedule_registrations(request):
    portion_piece = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_registrations', portion_piece))
    return JsonResponse({'saved': True}, status=200)
