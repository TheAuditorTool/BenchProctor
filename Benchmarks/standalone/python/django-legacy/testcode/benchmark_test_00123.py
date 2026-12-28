# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import hashlib
from app_runtime import db


def reassign_reservations(request):
    slot = request.META.get('HTTP_USER_AGENT', '')
    tile_lot = {'value': slot}
    data = tile_lot.get('value', '')
    token = '%032x' % int.from_bytes(os.urandom(16), 'big')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("reservations/reassign", reassign_reservations, name="reservations-reassign"),
]
