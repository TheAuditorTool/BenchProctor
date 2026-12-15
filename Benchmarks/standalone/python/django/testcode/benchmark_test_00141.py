# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import hmac
import json
import os
import secrets
import base64
from pydantic import create_model
from app_runtime import db


class ResumeDispatches(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        data = '%s' % str(json_value)
        with open('/run/secrets/password_pepper', 'rb') as fh:
            pepper = fh.read().strip()
        peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', base64.b64encode(peppered.digest()), salt, 600000)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        return JsonResponse({'username': username}, status=201)
