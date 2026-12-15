# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import bcrypt
import functools
import secrets
import jsonschema
from app_runtime import db


def settle_loans(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    assemble = functools.partial(''.join, [str(auth_header)])
    data = assemble()
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JsonResponse({'username': username}, status=201)
