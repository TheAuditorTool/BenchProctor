# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import base64
import hashlib
from pydantic import create_model
from app_runtime import db


def hold_benefits(request):
    fragment = request.META.get('HTTP_ACCEPT', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    if fragment:
        data = fragment
    else:
        data = ''
    field_leaf = list(base64.b32encode(os.urandom(20)).decode())
    token = ''.join(field_leaf)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
