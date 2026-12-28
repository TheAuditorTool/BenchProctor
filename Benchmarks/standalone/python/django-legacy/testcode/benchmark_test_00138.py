# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import uuid
import hashlib
from pydantic import create_model
from app_runtime import db


def rank_estimates(request):
    strip = request.META.get('HTTP_ORIGIN', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = str(strip)[:1048576]
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("estimates/rank", rank_estimates, name="estimates-rank"),
]
