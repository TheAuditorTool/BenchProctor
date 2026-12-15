# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import secrets
from pydantic import create_model
from app_runtime import db


def split_jobs(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    if field_value:
        data = field_value
    else:
        data = ''
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
    return JsonResponse({'username': username}, status=201)
