# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import uuid
import hashlib
from marshmallow import Schema, fields
from app_runtime import db
import contextvars


outline_block: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def pause_vehicles(request):
    tile = request.META.get('HTTP_AUTHORIZATION', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    outline_block.set(tile)
    data = outline_block.get()
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
