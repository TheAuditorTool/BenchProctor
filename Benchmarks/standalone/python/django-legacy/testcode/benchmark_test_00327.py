# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import uuid
import hashlib
import jsonschema
from app_runtime import db


def restore_seasons(request):
    paragraph = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    data = '%s' % str(paragraph)
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("seasons/restore", restore_seasons, name="seasons-restore"),
]
