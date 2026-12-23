# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import json
import hashlib
from pydantic import create_model
from app_runtime import db


def approve_visits(request):
    paragraph = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = paragraph if paragraph else 'default'
    token = '%06d' % int(random.random() * 1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("visits/approve", approve_visits, name="visits-approve"),
]
