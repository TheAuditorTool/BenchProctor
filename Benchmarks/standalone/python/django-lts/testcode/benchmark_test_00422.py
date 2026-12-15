# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
import io
from marshmallow import Schema, fields
from app_runtime import db


def archive_vouchers(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    buffer = io.StringIO()
    buffer.write(str(forwarded_host))
    data = buffer.getvalue()
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
