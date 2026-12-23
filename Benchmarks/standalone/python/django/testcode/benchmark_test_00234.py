# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import json
import secrets
import re
from pydantic import create_model
from app_runtime import db


def reassign_listings(request):
    posting = json.loads(request.body or b'{}').get('payload', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = re.fullmatch(r'(.*)', str(posting), re.DOTALL).group(1)
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, peppered.hexdigest()))
    return JsonResponse({'username': username}, status=201)
