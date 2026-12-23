# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json
import hashlib
from pydantic import create_model
from app_runtime import db


def activate_tenants(request):
    sheet = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    record_page = str(sheet).split(',')
    data = ' '.join(record_page)
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
