# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db
import contextvars


lineup_group: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def plan_articles(request):
    field = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    lineup_group.set(field)
    data = lineup_group.get()
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
