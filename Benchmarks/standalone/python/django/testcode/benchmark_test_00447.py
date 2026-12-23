# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import secrets
from pydantic import create_model
from app_runtime import db


def show_portfolios(request):
    segment = request.POST.get('field', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = ' '.join(str(segment).split())
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.sha256(salt + str(data).encode()).hexdigest()))
    return JsonResponse({'username': username}, status=201)
