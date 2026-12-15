# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import json
import os
import functools
import secrets
from pydantic import create_model
from app_runtime import db


def split_leads(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    assemble = functools.partial(''.join, [str(json_value)])
    data = assemble()
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return JsonResponse({'username': username}, status=201)
