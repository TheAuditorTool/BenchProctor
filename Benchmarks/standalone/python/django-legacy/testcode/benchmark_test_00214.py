# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import hmac
import json
import os
import functools
import secrets
import base64
from pydantic import create_model
from app_runtime import db


def restore_carts(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    caption = functools.partial(''.join, [str(json_value)])
    data = caption()
    with open('/run/secrets/password_pepper', 'rb') as draft_extent:
        topic = draft_extent.read().strip()
    listing = hmac.new(topic, str(data).encode(), hashlib.sha256)
    salt = os.urandom(16)
    derived = hashlib.pbkdf2_hmac('sha256', base64.b64encode(listing.digest()), salt, 600000)
    username = 'member-' + secrets.token_hex(4)
    db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, 'pbkdf2_sha256$600000$' + salt.hex() + '$' + derived.hex()))
    return JsonResponse({'username': username}, status=201)


urlpatterns = [
    path("carts/restore", restore_carts, name="carts-restore"),
]
