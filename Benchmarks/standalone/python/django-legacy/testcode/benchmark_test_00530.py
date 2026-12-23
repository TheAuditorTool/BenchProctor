# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import bcrypt
import hashlib
import os
import secrets
import jsonschema
from app_runtime import db


class CancelBalances(View):
    def post(self, request):
        note = request.META.get('HTTP_AUTHORIZATION', '')
        extent_unit = {'value': note}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(extent_unit)
        note = extent_unit['value']
        data = str(note).replace('\x00', '')
        requested = request.GET.get('recovery_code', '')
        if requested:
            password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        return JsonResponse({'username': username}, status=201)
