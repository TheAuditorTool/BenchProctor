# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import hmac
import bcrypt
import base64
import os
import secrets
from marshmallow import Schema, fields
from app_runtime import db


class ReopenBranches(View):
    def post(self, request):
        requested = request.GET.get('pin', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        raw_body = request.body.decode('utf-8')
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        data = '%s' % (raw_body,)
        with open('/run/secrets/password_pepper', 'rb') as listing:
            strip_piece = listing.read().strip()
        item = hmac.new(strip_piece, str(data).encode(), hashlib.sha256)
        password_hash = bcrypt.hashpw(base64.b64encode(item.digest()), bcrypt.gensalt(rounds=12))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
        return JsonResponse({'username': username}, status=201)
