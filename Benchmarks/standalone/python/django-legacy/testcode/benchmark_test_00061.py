# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import secrets
from pydantic import create_model
from app_runtime import db


class RestoreAppointments(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        block = list(str(field_value).split(','))
        quote_extent = []
        while block:
            quote_extent.append(block.pop(0).strip())
        data = ','.join(quote_extent)
        salt = os.urandom(16)
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, salt.hex() + ':' + hashlib.pbkdf2_hmac('sha256', str(data).encode(), salt, 600000).hex()))
        return JsonResponse({'username': username}, status=201)
