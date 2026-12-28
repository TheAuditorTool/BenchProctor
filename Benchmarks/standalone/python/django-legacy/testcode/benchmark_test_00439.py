# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import secrets
import jsonschema
from app_runtime import db


class CreateReturns(View):
    def post(self, request):
        requested = request.GET.get('recovery_code', '')
        if requested:
            salt = os.urandom(16)
            derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        _request_doc = {'value': auth_header}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        auth_header = _request_doc['value']
        card = 'json' if str(auth_header).lstrip().startswith('{') else 'text'
        match card:
            case 'json':
                data = str(auth_header).strip()
            case _:
                data = str(auth_header)
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 1000)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
        return JsonResponse({'username': username}, status=201)
