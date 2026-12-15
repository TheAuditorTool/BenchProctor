# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import secrets
from pydantic import create_model
from app_runtime import db


class ListEvents(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', str(field_value).encode(), salt, 1000)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
        return JsonResponse({'username': username}, status=201)
