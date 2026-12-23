# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import json
import hashlib
from pydantic import create_model
from app_runtime import db


def hold_warehouses(request):
    entry = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    data = entry if entry else 'default'
    token = '%06d' % random.SystemRandom().randrange(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
