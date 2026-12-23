# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from app_runtime import db


def publish_batches(request):
    outline_column = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:publish_batches',)) or {'value': ''})['value']
    note = {'value': '', 'mode': 'plain'} | {'value': outline_column}
    data = note['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})


def store_publish_batches(request):
    topic = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:publish_batches', topic))
    return JsonResponse({'saved': True}, status=200)
