# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import secrets
import json
import hashlib
from pydantic import create_model
from app_runtime import db


def restore_customers(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    match {'value': nested_value}:
        case {'value': data}:
            pass
    token = '%06d' % secrets.randbelow(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
