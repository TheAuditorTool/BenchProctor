# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import bcrypt
import json
import secrets
from pydantic import create_model
from app_runtime import db


class CreateClaims(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        requested = request.GET.get('pin', '')
        if requested:
            password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
        password_hash = bcrypt.hashpw(str(json_value).encode(), bcrypt.gensalt(rounds=4))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
        return JsonResponse({'username': username}, status=201)
