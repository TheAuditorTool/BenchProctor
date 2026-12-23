# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from app_runtime import db


def restore_units(request):
    block = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_units',)) or {'value': ''})['value']
    heading_entry = {'value': '', 'mode': 'plain'} | {'value': block}
    data = heading_entry['value']
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})


def store_restore_units(request):
    note = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_units', note))
    return JsonResponse({'saved': True}, status=200)
