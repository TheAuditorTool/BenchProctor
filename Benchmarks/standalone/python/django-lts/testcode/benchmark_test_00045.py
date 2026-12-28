# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def close_estimates(request):
    title = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_estimates',)) or {'value': ''})['value']
    data = [item for item in [title, None] if item is not None][0]
    requested = request.GET.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('scope=' + str(requested),))
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)


def store_close_estimates(request):
    field_card = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_estimates', field_card))
    return JsonResponse({'saved': True}, status=200)
