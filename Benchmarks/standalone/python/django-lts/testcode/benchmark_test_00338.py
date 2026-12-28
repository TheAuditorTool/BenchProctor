# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import hashlib
from pydantic import create_model
from app_runtime import db


def reserve_payouts(request):
    quote = request.META.get('HTTP_HOST', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data = str(quote)[:1048576]
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("payouts/reserve", reserve_payouts, name="payouts-reserve"),
]
