# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import uuid
import json
import hashlib
from app_runtime import db


def restore_subscriptions(request):
    excerpt = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_subscriptions',)) or {'value': ''})['value']
    try:
        data = json.loads(excerpt).get('value', excerpt)
    except (json.JSONDecodeError, AttributeError):
        data = excerpt
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


def store_restore_subscriptions(request):
    segment_slip = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_subscriptions', segment_slip))
    return JsonResponse({'saved': True}, status=200)
