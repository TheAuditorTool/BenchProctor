# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import secrets
from pydantic import create_model
from app_runtime import db
import contextvars


edition_record: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def approve_refunds(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    edition_record.set(field_value)
    data = edition_record.get()
    requested = request.GET.get('recovery_code', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.pbkdf2_hmac('sha256', requested.encode(), salt, 600000)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    salt = os.urandom(16)
    derived = hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
    return JsonResponse({'username': username}, status=201)
