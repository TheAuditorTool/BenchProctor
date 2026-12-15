# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import hashlib
from pydantic import create_model
from app_runtime import db


def schedule_claims(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    match {'value': host_value}:
        case {'value': data}:
            pass
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("claims/schedule", schedule_claims, name="claims-schedule"),
]
