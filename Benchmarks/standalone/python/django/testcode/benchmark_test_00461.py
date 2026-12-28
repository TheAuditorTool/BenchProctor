# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import hashlib
from pydantic import create_model
from app_runtime import db


def reassign_ratings(request):
    tile = request.META.get('HTTP_ORIGIN', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = '%s' % str(tile)
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("ratings/reassign", reassign_ratings, name="ratings-reassign"),
]
