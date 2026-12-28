# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import bcrypt
import secrets
from pydantic import create_model
from app_runtime import db


class ResumeFulfillments(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
        data, entry, outline_card = str(field_value).partition('\x00')
        requested = request.GET.get('recovery_code', '')
        if requested:
            password_hash = bcrypt.hashpw(requested.encode(), bcrypt.gensalt(rounds=12))
            db.execute('INSERT INTO vault (owner, secret) VALUES (?, ?)', ('recovery:' + secrets.token_hex(8), password_hash.decode()))
        username = 'member-' + secrets.token_hex(4)
        db.execute('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', (username, bcrypt.hashpw(str(data).encode(), bcrypt.gensalt(rounds=12)).decode()))
        return JsonResponse({'username': username}, status=201)
