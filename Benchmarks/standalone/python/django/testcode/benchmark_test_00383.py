# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import bcrypt
import json
import secrets
from pydantic import create_model
from app_runtime import db


def notify_workorders(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % str(json_value)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
    return JsonResponse({'username': username}, status=201)
