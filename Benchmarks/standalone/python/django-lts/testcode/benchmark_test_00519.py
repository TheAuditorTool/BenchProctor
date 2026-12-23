# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from dataclasses import dataclass
import json
import secrets
from pydantic import create_model
from app_runtime import db


@dataclass
class PortfolioBatch:
    payload: str
    content_type: str = 'text/plain'

def reschedule_timesheets(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    card = PortfolioBatch(payload=json_value)
    data = card.payload
    salt = os.urandom(16)
    derived = hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
    return JsonResponse({'username': username}, status=201)
