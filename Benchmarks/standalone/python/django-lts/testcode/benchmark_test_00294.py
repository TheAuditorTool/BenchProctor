# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def reserve_suppliers(request):
    record = request.POST.get('multipart_field', '')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    token = os.urandom(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(record), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("suppliers/reserve", reserve_suppliers, name="suppliers-reserve"),
]
