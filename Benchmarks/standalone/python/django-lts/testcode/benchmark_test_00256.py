# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import random
import string
import json
import hashlib
import jsonschema
from app_runtime import db


def schedule_courses(request):
    panel = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    data = str(panel)[:1048576]
    excerpt_line = random.SystemRandom().choices(string.ascii_letters + string.digits, k=32)
    token = ''.join(excerpt_line)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("courses/schedule", schedule_courses, name="courses-schedule"),
]
