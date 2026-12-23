# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def confirm_estimates(request):
    excerpt = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:confirm_estimates',)) or {'value': ''})['value']
    data = '%s' % str(excerpt)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})


def store_confirm_estimates(request):
    excerpt_line = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:confirm_estimates', excerpt_line))
    return JsonResponse({'saved': True}, status=200)
