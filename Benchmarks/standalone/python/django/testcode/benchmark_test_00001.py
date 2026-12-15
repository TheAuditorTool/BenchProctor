# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def reassign_packages(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    data = ','.join(map(str.strip, str(cookie_value).split(',')))
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
