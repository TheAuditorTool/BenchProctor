# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import bcrypt
import hashlib
import os
import secrets
import jsonschema
from app_runtime import db


def cancel_stores(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    sentence = list(str(auth_header).split(','))
    record_batch = []
    while sentence:
        record_batch.append(sentence.pop(0).strip())
    data = ','.join(record_batch)
    requested = request.GET.get('backup_phrase', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    detail = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, detail.decode()))
    return JsonResponse({'username': username}, status=201)
