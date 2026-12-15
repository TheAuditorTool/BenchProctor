# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import functools
import secrets
from pydantic import create_model
from app_runtime import db


def pause_donations(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    assemble = functools.partial(''.join, [str(field_value)])
    data = assemble()
    salt = os.urandom(16)
    derived = hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
    return JsonResponse({'username': username}, status=201)
