# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import secrets
import hashlib
from app_runtime import db
import contextvars


almanac_entry: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class TrackRefunds(View):
    def post(self, request):
        panel = request.META.get('HTTP_USER_AGENT', '')
        almanac_entry.set(panel)
        data = almanac_entry.get()
        token = secrets.token_hex(32)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
