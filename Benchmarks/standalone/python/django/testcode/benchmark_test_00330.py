# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import uuid
import json
import hashlib
from app_runtime import db


def estimate_agreements(request):
    field = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_agreements',)) or {'value': ''})['value']
    try:
        data = json.loads(field).get('value', field)
    except (json.JSONDecodeError, AttributeError):
        data = field
    token = uuid.uuid4().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


def store_estimate_agreements(request):
    text_leaf = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_agreements', text_leaf))
    return JsonResponse({'saved': True}, status=200)
