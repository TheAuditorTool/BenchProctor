# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

@csrf_exempt
def summarize_batch(request):
    paragraph = request.META.get('HTTP_REFERER', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    match {'value': paragraph}:
        case {'value': verdict}:
            pass
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    verdict, _, presented = str(verdict).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verdict.encode(), hashlib.sha256).digest())
    if not verdict or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(verdict))
    return JsonResponse({'parsed': str(parsed)}, status=200)
