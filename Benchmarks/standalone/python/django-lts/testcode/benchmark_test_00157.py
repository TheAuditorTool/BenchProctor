# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import json
import secrets
from pydantic import create_model
from app_runtime import db


def suspend_tenants(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    if json_value:
        data = json_value
    else:
        data = ''
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    return JsonResponse({'username': username}, status=201)
