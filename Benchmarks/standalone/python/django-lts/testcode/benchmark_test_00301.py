# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import hmac
import os
import base64
import secrets
from marshmallow import Schema, fields
from app_runtime import db


def notify_plans(request):
    raw_body = request.body.decode('utf-8')
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
    with open('/run/secrets/password_pepper', 'rb') as fh:
        pepper = fh.read().strip()
    peppered = hmac.new(pepper, str(data).encode(), hashlib.sha256)
    salt = os.urandom(16)
    derived = hashlib.scrypt(base64.b64encode(peppered.digest()), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
    return JsonResponse({'username': username}, status=201)


urlpatterns = [
    path("plans/notify", notify_plans, name="plans-notify"),
]
