# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import uuid
import hashlib
import base64
import jsonschema
from app_runtime import db


def pause_trainings(request):
    quote = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    def settle_lot(excerpt_field):
        return excerpt_field.strip()
    data = settle_lot(quote)
    token = uuid.uuid4().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("trainings/pause", pause_trainings, name="trainings-pause"),
]
