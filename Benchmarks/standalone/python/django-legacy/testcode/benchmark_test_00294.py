# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def settle_expenses(request):
    memo = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_expenses',)) or {'value': ''})['value']
    match {'value': memo}:
        case {'value': data}:
            pass
    topic_entry = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(data),))
    if topic_entry is None or topic_entry['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)


def store_settle_expenses(request):
    slot = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_expenses', slot))
    return JsonResponse({'saved': True}, status=200)
