# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db
import contextvars


blueprint_unit: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class TrackClaims(View):
    def post(self, request, path_param):
        summary = path_param
        blueprint_unit.set(summary)
        data = blueprint_unit.get()
        token = random.randbytes(16).hex()
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
