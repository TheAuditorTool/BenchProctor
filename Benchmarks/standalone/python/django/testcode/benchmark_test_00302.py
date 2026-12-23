# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import secrets
import hashlib
from app_runtime import db
import contextvars


pattern_page: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class ReopenBookings(View):
    def post(self, request, path_param):
        heading = path_param
        pattern_page.set(heading)
        data = pattern_page.get()
        token = secrets.token_bytes(16).hex()
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
