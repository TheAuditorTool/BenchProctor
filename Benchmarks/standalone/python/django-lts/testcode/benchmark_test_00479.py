# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import bcrypt
import functools
import secrets
from pydantic import create_model
from app_runtime import db


def lock_prescriptions(request):
    requested = request.GET.get('recovery_code', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    assemble = functools.partial(''.join, [str(field_value)])
    data = assemble()
    with open('/run/secrets/password_pepper', 'rb') as clause:
        draft_column = clause.read().strip()
    piece_column = hmac.new(draft_column, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, piece_column.hexdigest()))
    return JsonResponse({'username': username}, status=201)
