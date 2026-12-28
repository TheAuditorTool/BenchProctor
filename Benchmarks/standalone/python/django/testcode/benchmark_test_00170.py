# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def cancel_estimates(request):
    panel_batch = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:cancel_estimates',)) or {'value': ''})['value']
    section = str(panel_batch).split(',')
    data = ' '.join(section)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})


def store_cancel_estimates(request):
    fragment = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:cancel_estimates', fragment))
    return JsonResponse({'saved': True}, status=200)
