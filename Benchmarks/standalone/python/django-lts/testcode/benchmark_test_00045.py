# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import uuid
import hashlib
from pydantic import create_model
from app_runtime import db


def submit_assets(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    def values(item):
        yield item
    data = next(values(host_value))
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
