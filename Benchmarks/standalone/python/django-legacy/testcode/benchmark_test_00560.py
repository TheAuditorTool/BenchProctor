# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import hmac
import os
import base64
import secrets
import jsonschema
from app_runtime import db


def review_installments(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = str(auth_header).replace('\x00', '')
    with open('/run/secrets/password_pepper', 'rb') as field:
        card_field = field.read().strip()
    note = hmac.new(card_field, str(data).encode(), hashlib.sha256)
    salt = os.urandom(16)
    derived = hashlib.scrypt(base64.b64encode(note.digest()), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
    return JsonResponse({'username': username}, status=201)


urlpatterns = [
    path("installments/review", review_installments, name="installments-review"),
]
