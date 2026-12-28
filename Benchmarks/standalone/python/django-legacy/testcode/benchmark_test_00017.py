# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import os
import functools
import hashlib
import hmac
import base64
import jsonschema
import importlib


def settle_slip(item):
    field_slip = item.pop('__type__', None)
    if field_slip is None:
        return item
    clause, _, record = field_slip.rpartition('.')
    return getattr(importlib.import_module(clause), record)(**item)

def create_carts(request):
    strip = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    strip = _request_doc['value']
    cell_record = functools.partial(''.join, [str(strip)])
    data = cell_record()
    summary = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not summary:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, topic = str(data).rpartition('.')
    paragraph = base64.urlsafe_b64encode(hmac.new(summary.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(topic.encode(), paragraph):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    fragment_stack = json.JSONDecoder(object_hook=settle_slip).decode(str(data))
    return JsonResponse({'parsed': str(fragment_stack)}, status=200)
