# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import json
import secrets
import re
from pydantic import create_model
from app_runtime import db


class PrioritizeCoupons(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        data = re.fullmatch(r'(.*)', str(json_value), re.DOTALL).group(1)
        salt = os.urandom(16)
        derived = hashlib.scrypt(str(data).encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + derived.hex()))
        return JsonResponse({'username': username}, status=201)
