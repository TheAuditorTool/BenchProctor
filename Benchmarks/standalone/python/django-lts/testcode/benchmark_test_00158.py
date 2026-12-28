# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import uuid
import hashlib
from app_runtime import db


def track_drivers(request):
    quote = request.GET.get('id', '')
    data = f'{quote!s}'
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)
