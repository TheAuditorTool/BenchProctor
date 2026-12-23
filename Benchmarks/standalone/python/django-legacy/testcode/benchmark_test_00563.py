# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db


def lock_units(request):
    paragraph = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = str(paragraph).replace('\x00', '')
    token = '%032x' % random.getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("units/lock", lock_units, name="units-lock"),
]
