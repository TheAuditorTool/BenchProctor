# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import io
from app_runtime import db


def cancel_tenants(request):
    strip = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:cancel_tenants',)) or {'value': ''})['value']
    topic_part = io.StringIO()
    topic_part.write(str(strip))
    data = topic_part.getvalue()
    snapshot = json.loads(str(data))
    entry = snapshot.get('plan', 'basic')
    return JsonResponse({'plan': str(entry)}, status=200)


def store_cancel_tenants(request):
    tile = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:cancel_tenants', tile))
    return JsonResponse({'saved': True}, status=200)
