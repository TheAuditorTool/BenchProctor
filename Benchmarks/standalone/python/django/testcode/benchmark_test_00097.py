# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import bcrypt
import json
import secrets
from pydantic import create_model
from app_runtime import db


def assign_addresses(request):
    slot = json.loads(request.body or b'{}').get('payload', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    row_card = list(str(slot).split(','))
    segment = []
    while row_card:
        segment.append(row_card.pop(0).strip())
    data = ','.join(segment)
    requested = request.GET.get('backup_phrase', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    remark = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, remark.decode()))
    return JsonResponse({'username': username}, status=201)
