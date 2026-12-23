# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db
import contextvars


outline_panel: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class PriceWishlists(View):
    def post(self, request):
        record = request.META.get('HTTP_USER_AGENT', '')
        outline_panel.set(record)
        data = outline_panel.get()
        token = '%032x' % random.getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
