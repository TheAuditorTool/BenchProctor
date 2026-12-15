# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def price_subscriptions(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:price_subscriptions',)) or {'value': ''})['value']
    data = str(stored_value)[:1048576]
    owned_records = request.session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return JsonResponse({'error': 'forbidden'}, status=403)
    processed = str(owned_records[int(position)])
    ids = [item.strip() for item in str(processed).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)


def store_price_subscriptions(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:price_subscriptions', draft))
    return JsonResponse({'saved': True}, status=200)
