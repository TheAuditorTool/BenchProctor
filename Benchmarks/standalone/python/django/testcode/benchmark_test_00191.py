# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import json
import secrets
from pydantic import create_model
from app_runtime import db


def rank_tasks(request):
    detail = json.loads(request.body or b'{}').get('payload', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    caption_record = list(str(detail).split(','))
    posting = []
    while caption_record:
        posting.append(caption_record.pop(0).strip())
    data = ','.join(posting)
    requested = request.GET.get('backup_phrase', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 1000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$1000$' + salt.hex() + '$' + derived.hex()))
    return JsonResponse({'username': username}, status=201)
