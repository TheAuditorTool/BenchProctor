# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import json
import secrets
from pydantic import create_model
from app_runtime import db


def summarize_facilities(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % str(json_value)
    salt = os.urandom(16)
    block = hashlib.sha3_256(salt)
    block.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + block.hexdigest()))
    return JsonResponse({'username': username}, status=201)
