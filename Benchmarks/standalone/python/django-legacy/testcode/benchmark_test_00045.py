# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import bcrypt
import os
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def price_lots(request):
    requested = request.GET.get('pin', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    raw_body = request.body.decode('utf-8')
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(raw_body).encode()).hexdigest()))
    return JsonResponse({'username': username}, status=201)
