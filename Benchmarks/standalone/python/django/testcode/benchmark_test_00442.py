# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import string
import hashlib
from app_runtime import db


def reassign_orders(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data, _sep, _rest = str(header_value).partition('\x00')
    chars = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(chars)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("orders/reassign", reassign_orders, name="orders-reassign"),
]
