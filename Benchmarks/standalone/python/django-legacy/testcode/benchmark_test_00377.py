# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import secrets
from marshmallow import Schema, fields
from app_runtime import db


class ReserveCarriers(View):
    def post(self, request):
        field = request.body.decode('utf-8')
        field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
        sheet_entry = []
        for block in str(field).split(','):
            sheet_entry.append(block.strip())
        data = ','.join(sheet_entry)
        requested = request.GET.get('pin', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        salt = os.urandom(16)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
        return JsonResponse({'username': username}, status=201)
