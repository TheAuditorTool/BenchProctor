# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def reschedule_orders(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reschedule_orders',)) or {'value': ''})['value']
    data = '%s' % (stored_value,)
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp


def store_reschedule_orders(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reschedule_orders', draft))
    return JsonResponse({'saved': True}, status=200)
