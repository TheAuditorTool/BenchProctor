# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
from pydantic import create_model
from app_runtime import db


def detail_leases(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = str(origin_value).replace('\x00', '')
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
