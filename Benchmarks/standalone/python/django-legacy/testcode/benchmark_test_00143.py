# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import bcrypt
import hashlib
import os
import secrets
from pydantic import create_model
from app_runtime import db
import contextvars


chapter_item: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class ApproveMenus(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        chapter_item.set(field_value)
        data = chapter_item.get()
        requested = request.GET.get('recovery_code', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
        return JsonResponse({'username': username}, status=201)
