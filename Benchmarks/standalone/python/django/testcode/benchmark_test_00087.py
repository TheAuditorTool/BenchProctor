# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import bcrypt
import secrets
from pydantic import create_model
from app_runtime import db


def submit_carriers(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    parts = str(field_value).split(',')
    data = ' '.join(parts)
    password_hash = bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=4))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JsonResponse({'username': username}, status=201)
