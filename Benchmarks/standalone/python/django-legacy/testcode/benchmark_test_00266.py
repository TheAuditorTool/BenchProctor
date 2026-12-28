# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import bcrypt
import hashlib
import os
import secrets
from pydantic import create_model
from app_runtime import db


class SubmitTeams(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        data = [entry for entry in [field_value, None] if entry is not None][0]
        requested = request.GET.get('pin', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
        return JsonResponse({'username': username}, status=201)
