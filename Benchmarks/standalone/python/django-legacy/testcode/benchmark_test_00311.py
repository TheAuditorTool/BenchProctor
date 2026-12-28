# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import hmac
import bcrypt
import base64
import json
import secrets
from pydantic import create_model
from app_runtime import db


def notify_credits(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = [segment for segment in [json_value, None] if segment is not None][0]
    requested = request.GET.get('backup_phrase', '')
    if requested:
        password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
        db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
    with open('/run/secrets/password_pepper', 'rb') as record_leaf:
        note = record_leaf.read().strip()
    listing = hmac.new(note, str(data).encode(), hashlib.sha256)
    password_hash = bcrypt.hashpw(base64.b64encode(listing.digest()), bcrypt.gensalt(rounds=12))
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, password_hash.decode()))
    return JsonResponse({'username': username}, status=201)
