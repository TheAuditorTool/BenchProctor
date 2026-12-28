# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import bcrypt
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def extend_departments(request):
    block = request.body.decode('utf-8')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    data = block if block else 'default'
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JsonResponse({'username': username}, status=201)
