# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import secrets
from marshmallow import Schema, fields
from app_runtime import db
import contextvars


almanac_block: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def show_itineraries(request):
    draft = request.body.decode('utf-8')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    almanac_block.set(draft)
    data = almanac_block.get()
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
    return JsonResponse({'username': username}, status=201)
