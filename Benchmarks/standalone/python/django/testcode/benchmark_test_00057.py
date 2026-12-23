# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db
import contextvars


palette_row: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def batch_receipts(request):
    heading = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    palette_row.set(heading)
    data = palette_row.get()
    token = random.SystemRandom().randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
