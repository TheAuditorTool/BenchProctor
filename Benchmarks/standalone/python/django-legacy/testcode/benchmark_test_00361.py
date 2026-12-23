# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import json
import functools
import secrets
from pydantic import create_model
from app_runtime import db


def submit_purchases(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    note = functools.partial(''.join, [str(json_value)])
    data = note()
    with open('/run/secrets/password_pepper', 'rb') as sheet_batch:
        caption = sheet_batch.read().strip()
    topic = hmac.new(caption, str(data).encode(), hashlib.sha256)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, topic.hexdigest()))
    return JsonResponse({'username': username}, status=201)
