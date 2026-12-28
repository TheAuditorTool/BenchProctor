# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import json
import secrets
from pydantic import create_model
from app_runtime import db


class HoldArticles(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        sample = list(str(json_value).split(','))
        notice_leaf = []
        while sample:
            notice_leaf.append(sample.pop(0).strip())
        data = ','.join(notice_leaf)
        requested = request.GET.get('backup_phrase', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 1000)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
        return JsonResponse({'username': username}, status=201)
