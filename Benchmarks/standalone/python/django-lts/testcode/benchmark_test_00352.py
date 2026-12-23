# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import string
import json
import hashlib
from pydantic import create_model
from app_runtime import db


def reconcile_prices(request):
    draft = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    draft_column = {'value': draft}
    data = draft_column.get('value', '')
    panel = random.SystemRandom().choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(panel)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
