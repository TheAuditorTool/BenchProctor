# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
from marshmallow import Schema, fields
from app_runtime import db
import contextvars


almanac_record: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def prioritize_memberships(request):
    page = request.META.get('HTTP_AUTHORIZATION', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    almanac_record.set(page)
    data = almanac_record.get()
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
