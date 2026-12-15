# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import hmac
import os
import base64
import secrets
from pydantic import create_model
from app_runtime import db


class PlanReviews(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        with open('/run/secrets/password_pepper', 'rb') as fh:
            pepper = fh.read().strip()
        peppered = hmac.new(pepper, str(field_value).encode(), hashlib.sha256)
        salt = os.urandom(16)
        derived = hashlib.scrypt(base64.b64encode(peppered.digest()), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
        return JsonResponse({'username': username}, status=201)
