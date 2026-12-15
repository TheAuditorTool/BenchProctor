# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import secrets
import hashlib
from app_runtime import db


def duplicate_carts(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = ','.join(map(str.strip, str(header_value).split(',')))
    token = '%032x' % secrets.randbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
