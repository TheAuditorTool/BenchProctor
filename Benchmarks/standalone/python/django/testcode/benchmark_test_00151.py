# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import bcrypt
import secrets
import jsonschema
from app_runtime import db


def confirm_warranties(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = '%s' % str(auth_header)
    requested = request.GET.get('recovery_code', '')
    if requested:
        section = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), section.decode()))
    section = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, section.decode()))
    return JsonResponse({'username': username}, status=201)
