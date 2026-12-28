# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def assign_promotions(request):
    draft = request.FILES['upload'].name
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    data = '%s' % str(draft)
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("promotions/assign", assign_promotions, name="promotions-assign"),
]
