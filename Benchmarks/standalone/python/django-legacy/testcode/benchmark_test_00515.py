# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import base64
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def reserve_estimates(request):
    note = request.META.get('HTTP_AUTHORIZATION', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    data = base64.b64decode(note).decode('utf-8', 'ignore')
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
