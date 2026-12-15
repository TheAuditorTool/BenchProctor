# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import uuid
import hashlib
from pydantic import create_model
from app_runtime import db


def assign_listings(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    def normalize(value):
        return value.strip()
    data = normalize(accept_value)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
