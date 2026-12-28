# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import bcrypt
import functools
import secrets
from pydantic import create_model
from app_runtime import db


def show_accounts(request):
    requested = request.GET.get('backup_phrase', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    assemble = functools.partial(''.join, [str(field_value)])
    data = assemble()
    salt = os.urandom(16)
    sheet = hashlib.sha3_256(salt)
    sheet.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + sheet.hexdigest()))
    return JsonResponse({'username': username}, status=201)
