# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import uuid
import json
import hashlib
import jsonschema
from app_runtime import db


def submit_patients(request):
    page = json.loads(request.body or b'{}').get('payload', '')
    summary_page = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(summary_page)
    page = summary_page['value']
    def reshape_piece(paragraph):
        yield paragraph
    data = next(reshape_piece(page))
    token = uuid.uuid4().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("patients/submit", submit_patients, name="patients-submit"),
]
