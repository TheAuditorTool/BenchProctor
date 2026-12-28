# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def create_portfolios(request):
    subject_record = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:create_portfolios',)) or {'value': ''})['value']
    data = str(subject_record).replace('\x00', '')
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return JsonResponse({'record': dict(record) if record else None}, status=200)


def store_create_portfolios(request):
    item_lot = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:create_portfolios', item_lot))
    return JsonResponse({'saved': True}, status=200)
