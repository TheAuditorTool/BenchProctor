# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import secrets
import jsonschema
from app_runtime import db


class SplitPayouts(View):
    def post(self, request):
        note = request.META.get('HTTP_AUTHORIZATION', '')
        sentence_slip = {'value': note}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(sentence_slip)
        note = sentence_slip['value']
        data = '%s' % (note,)
        requested = request.GET.get('pin', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
        salt = os.urandom(16)
        topic = hashlib.sha3_256(salt)
        topic.update(str(data).encode())
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + topic.hexdigest()))
        return JsonResponse({'username': username}, status=201)
