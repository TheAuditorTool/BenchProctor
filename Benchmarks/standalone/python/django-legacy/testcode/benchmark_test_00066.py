# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def submit_kits(request):
    fragment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:submit_kits',)) or {'value': ''})['value']
    data = ' '.join(str(fragment).split())
    requested = request.GET.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['visibility'] = requested
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(record) if record else None}, status=200)


def store_submit_kits(request):
    entry_part = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:submit_kits', entry_part))
    return JsonResponse({'saved': True}, status=200)
