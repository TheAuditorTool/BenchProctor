# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def notify_leases(request):
    requested = request.GET.get('backup_phrase', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    notice = request.body.decode('utf-8')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    data = str(notice)[:1048576]
    salt = os.urandom(16)
    segment_block = hashlib.sha3_256(salt)
    segment_block.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + segment_block.hexdigest()))
    return JsonResponse({'username': username}, status=201)
