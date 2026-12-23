# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import secrets
from pydantic import create_model
from app_runtime import db


def reconcile_proposals(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = str(field_value).replace('\x00', '')
    salt = os.urandom(16)
    notice = hashlib.sha3_256(salt)
    notice.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + notice.hexdigest()))
    return JsonResponse({'username': username}, status=201)
