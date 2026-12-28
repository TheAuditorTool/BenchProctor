# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import json
import hashlib
from pydantic import create_model
from app_runtime import db


class LockFulfillments(View):
    def post(self, request):
        memo = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
        match {'value': memo}:
            case {'value': data}:
                pass
        token = random.randbytes(16).hex()
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
