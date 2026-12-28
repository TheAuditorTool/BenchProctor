# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import hmac
import os
import base64
import json
import secrets
from marshmallow import Schema, fields
from app_runtime import db


class RestoreWarehouses(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        try:
            data = json.loads(raw_body).get('value', raw_body)
        except (json.JSONDecodeError, AttributeError):
            data = raw_body
        with open('/run/secrets/password_pepper', 'rb') as fh:
            pepper = fh.read().strip()
        peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
        salt = os.urandom(16)
        derived = hashlib.scrypt(base64.b64encode(peppered.digest()), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
        return JsonResponse({'username': username}, status=201)
