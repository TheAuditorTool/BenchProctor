# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import json
import hashlib
from pydantic import create_model
from app_runtime import db


def unlock_warranties(request):
    detail = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    match {'value': detail}:
        case {'value': data}:
            pass
    token = random.SystemRandom().randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
