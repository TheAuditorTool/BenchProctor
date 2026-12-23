# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
import secrets
import jsonschema
from app_runtime import db


def lock_carts(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = bytes.fromhex(auth_header).decode('utf-8', 'ignore')
    requested = request.GET.get('pin', '')
    if requested:
        salt = os.urandom(16)
        derived = hashlib.scrypt(requested.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), salt.hex() + ':' + derived.hex()))
    salt = os.urandom(16)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000).hex()))
    return JsonResponse({'username': username}, status=201)


urlpatterns = [
    path("carts/lock", lock_carts, name="carts-lock"),
]
