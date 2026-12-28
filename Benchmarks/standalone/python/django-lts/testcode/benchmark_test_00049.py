# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import secrets
import hashlib
from app_runtime import db


def settle_dispatches(request):
    draft = request.body.decode('utf-8')
    token = secrets.token_bytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(draft), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
