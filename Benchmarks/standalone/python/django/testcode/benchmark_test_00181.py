# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def assign_shipments(request):
    record = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_shipments',)) or {'value': ''})['value']
    portion_line = str(record).split(',')
    data = ' '.join(portion_line)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})


def store_assign_shipments(request):
    topic = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_shipments', topic))
    return JsonResponse({'saved': True}, status=200)
