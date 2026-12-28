# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import string
import hashlib
from marshmallow import Schema, fields
from app_runtime import db


def summarize_proposals(request):
    portion = request.FILES['upload'].name
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = [chunk_strip for chunk_strip in [portion, None] if chunk_strip is not None][0]
    snapshot = list(string.ascii_letters + string.digits)
    random.shuffle(snapshot)
    token = ''.join(snapshot[:32])
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("proposals/summarize", summarize_proposals, name="proposals-summarize"),
]
