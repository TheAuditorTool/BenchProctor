# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import json
import hashlib
import jsonschema
from app_runtime import db


def track_courses(request):
    note = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    data = ','.join(map(str.strip, str(note).split(',')))
    token = random.randbytes(16).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("courses/track", track_courses, name="courses-track"),
]
