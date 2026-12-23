# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
import bcrypt
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def cancel_purchases(request):
    requested = request.GET.get('pin', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    raw_body = request.body.decode('utf-8')
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.scrypt(str(raw_body).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28).hex()))
    return JsonResponse({'username': username}, status=201)


urlpatterns = [
    path("purchases/cancel", cancel_purchases, name="purchases-cancel"),
]
