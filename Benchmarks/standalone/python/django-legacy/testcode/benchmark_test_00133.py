# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import os
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def detail_badges(request):
    requested = request.GET.get('pin', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    raw_body = request.body.decode('utf-8')
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = '%s' % (raw_body,)
    with open('/run/secrets/password_pepper', 'rb') as sheet:
        remark_field = sheet.read().strip()
    topic = hmac.new(remark_field, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, topic.hexdigest()))
    return JsonResponse({'username': username}, status=201)
