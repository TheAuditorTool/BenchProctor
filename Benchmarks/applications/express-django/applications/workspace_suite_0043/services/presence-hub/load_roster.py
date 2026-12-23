# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import os
import hashlib
import hmac
import base64
import jsonschema
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

@csrf_exempt
def load_roster(request):
    note = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    footnote = note if note else 'default'
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    footnote, _, presented = str(footnote).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), footnote.encode(), hashlib.sha256).digest())
    if not footnote or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(footnote))
    return JsonResponse({'parsed': str(parsed)}, status=200)
