# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import secrets
import hashlib
from app_runtime import db


def split_claims(request):
    page = request.META.get('HTTP_USER_AGENT', '')
    data = f'{page!s}'
    token = '%06d' % secrets.randbelow(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
