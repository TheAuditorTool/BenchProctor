# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import bcrypt
import secrets
from marshmallow import Schema, fields
from app_runtime import db


class ShowPickups(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        if raw_body:
            data = raw_body
        else:
            data = ''
        password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
        return JsonResponse({'username': username}, status=201)
