# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db


def duplicate_fulfillments(request):
    slot = request.body.decode('utf-8')
    match {'value': slot}:
        case {'value': data}:
            pass
    token = '%06d' % random.SystemRandom().randrange(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("fulfillments/duplicate", duplicate_fulfillments, name="fulfillments-duplicate"),
]
