# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import functools
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def extend_seasons(request):
    record = request.POST.get('multipart_field', '')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    page_batch = functools.partial(''.join, [str(record)])
    data = page_batch()
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("seasons/extend", extend_seasons, name="seasons-extend"),
]
