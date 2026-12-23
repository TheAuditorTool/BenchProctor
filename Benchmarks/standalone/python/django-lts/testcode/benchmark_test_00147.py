# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import bcrypt
import hashlib
import os
import secrets
import io
from pydantic import create_model
from app_runtime import db


def confirm_guests(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    draft = io.StringIO()
    draft.write(str(field_value))
    data = draft.getvalue()
    requested = request.GET.get('recovery_code', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JsonResponse({'username': username}, status=201)


urlpatterns = [
    path("guests/confirm", confirm_guests, name="guests-confirm"),
]
