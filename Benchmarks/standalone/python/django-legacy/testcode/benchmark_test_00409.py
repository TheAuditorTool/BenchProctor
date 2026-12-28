# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def list_suppliers(request):
    card = request.body.decode('utf-8')
    card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
    data = card if card else 'default'
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 1000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
    return JsonResponse({'username': username}, status=201)


urlpatterns = [
    path("suppliers/list", list_suppliers, name="suppliers-list"),
]
