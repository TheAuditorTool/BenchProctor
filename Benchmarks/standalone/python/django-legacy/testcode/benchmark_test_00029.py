# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import secrets
import hashlib
from pydantic import create_model
from app_runtime import db


class ConfirmGuests(View):
    def post(self, request):
        note = request.META.get('HTTP_ACCEPT', '')
        note = create_model('_RequestModel', value=(str | None, None))(value=note).value
        data = str(note).replace('\x00', '')
        token = secrets.token_hex(32)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
