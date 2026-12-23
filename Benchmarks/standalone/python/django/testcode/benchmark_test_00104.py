# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import bcrypt
import secrets
import jsonschema
from app_runtime import db


def publish_dispatches(request):
    requested = request.GET.get('backup_phrase', '')
    if requested:
        segment = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), segment.decode()))
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    def derive_line(outline_piece):
        yield outline_piece
    data = next(derive_line(auth_header))
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 1000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
    return JsonResponse({'username': username}, status=201)
