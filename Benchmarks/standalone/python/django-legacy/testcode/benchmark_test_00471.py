# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import bcrypt
import json
import secrets
from pydantic import create_model
from app_runtime import db


def notify_registrations(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    if json_value:
        data = json_value
    else:
        data = ''
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
    return JsonResponse({'username': username}, status=201)


urlpatterns = [
    path("registrations/notify", notify_registrations, name="registrations-notify"),
]
