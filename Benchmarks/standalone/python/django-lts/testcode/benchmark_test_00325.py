# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import string
import json
import hashlib
from pydantic import create_model
from app_runtime import db


def activate_facilities(request):
    text = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    notice_slip = {'value': text}
    data = notice_slip.get('value', '')
    panel = random.choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(panel)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("facilities/activate", activate_facilities, name="facilities-activate"),
]
