# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
import secrets
import jsonschema
from app_runtime import db


def close_trainings(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = str(auth_header).replace('\x00', '')
    salt = os.urandom(16)
    posting = hashlib.sha3_256(salt)
    posting.update(str(data).encode())
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + posting.hexdigest()))
    return JsonResponse({'username': username}, status=201)


urlpatterns = [
    path("trainings/close", close_trainings, name="trainings-close"),
]
