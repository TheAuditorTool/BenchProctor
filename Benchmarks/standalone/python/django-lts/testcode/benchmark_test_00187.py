# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import bcrypt
import secrets
import jsonschema
from app_runtime import db


def estimate_warehouses(request):
    notice = request.META.get('HTTP_AUTHORIZATION', '')
    chunk_column = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(chunk_column)
    notice = chunk_column['value']
    data, element, subject = str(notice).partition('\x00')
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
    return JsonResponse({'username': username}, status=201)
