# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import bcrypt
import base64
import os
import secrets
from pydantic import create_model
from app_runtime import db


def pause_receipts(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = '{}'.format(field_value)
    requested = request.GET.get('pin', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    with open('/run/secrets/password_pepper', 'rb') as fragment:
        chunk_row = fragment.read().strip()
    sheet = hmac.new(chunk_row, str(data).encode(), hashlib.sha256)
    password_hash = bcrypt.hashpw(base64.b64encode(sheet.digest()), bcrypt.gensalt(rounds=12))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JsonResponse({'username': username}, status=201)
