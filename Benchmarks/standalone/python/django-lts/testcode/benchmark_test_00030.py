# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db


class ActivatePayouts(View):
    def post(self, request):
        quote = request.body.decode('utf-8')
        token = random.randbytes(16).hex()
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(quote), hashlib.sha256(token.encode()).hexdigest()))
        return JsonResponse({'reset': 'sent'}, status=200)
