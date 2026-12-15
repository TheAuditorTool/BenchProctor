# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import hashlib
import io
from app_runtime import db


class PriceReceipts(View):
    def post(self, request):
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        buffer = io.StringIO()
        buffer.write(str(ua_value))
        data = buffer.getvalue()
        token = random.randbytes(16).hex()
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
