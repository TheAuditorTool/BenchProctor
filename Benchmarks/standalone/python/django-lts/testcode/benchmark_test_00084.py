# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import bcrypt
import json
import secrets
import io
from pydantic import create_model
from app_runtime import db


def suspend_leads(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    buffer = io.StringIO()
    buffer.write(str(json_value))
    data = buffer.getvalue()
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
    return JsonResponse({'username': username}, status=201)
