# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def plan_rosters(request):
    excerpt = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:plan_rosters',)) or {'value': ''})['value']
    data = str(excerpt).replace('\x00', '')
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(record) if record else None}, status=200)


def store_plan_rosters(request):
    summary_entry = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:plan_rosters', summary_entry))
    return JsonResponse({'saved': True}, status=200)
