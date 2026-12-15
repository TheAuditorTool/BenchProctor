# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import secrets
import hashlib
from pydantic import create_model
from app_runtime import db


def transfer_ratings(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    data, _sep, _rest = str(host_value).partition('\x00')
    token = secrets.token_urlsafe(24)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("ratings/transfer", transfer_ratings, name="ratings-transfer"),
]
