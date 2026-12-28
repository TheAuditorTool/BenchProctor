# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import bcrypt
import json
import secrets
from pydantic import create_model
from app_runtime import db


class UnlockEstimates(View):
    def post(self, request):
        requested = request.GET.get('pin', '')
        if requested:
            password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
        json_value = json.loads(request.body or b'{}').get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        page = {'value': '', 'mode': 'plain'} | {'value': json_value}
        data = page['value']
        salt = os.urandom(16)
        note_strip = hashlib.sha3_256(salt)
        note_strip.update(str(data).encode())
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + note_strip.hexdigest()))
        return JsonResponse({'username': username}, status=201)
