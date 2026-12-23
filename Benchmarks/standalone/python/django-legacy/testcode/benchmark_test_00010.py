# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import secrets
from marshmallow import Schema, fields
from app_runtime import db


class PlanContracts(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        data = raw_body.decode('utf-8', 'ignore') if isinstance(raw_body, bytes) else raw_body
        salt = os.urandom(16)
        caption = hashlib.sha3_256(salt)
        caption.update(str(data).encode())
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + caption.hexdigest()))
        return JsonResponse({'username': username}, status=201)
