# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import hmac
import os
import base64
import secrets
from marshmallow import Schema, fields
from app_runtime import db


class TransferAddresses(View):
    def post(self, request):
        requested = request.GET.get('backup_phrase', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
        raw_body = request.body.decode('utf-8')
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
        with open('/run/secrets/password_pepper', 'rb') as fh:
            pepper = fh.read().strip()
        peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
        return JsonResponse({'username': username}, status=201)
