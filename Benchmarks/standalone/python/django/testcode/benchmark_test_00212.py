# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import secrets
import hashlib
import io
from marshmallow import Schema, fields
from app_runtime import db


def summarize_seasons(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    buffer = io.StringIO()
    buffer.write(str(cookie_value))
    data = buffer.getvalue()
    token = secrets.token_hex(32)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
