# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import os
import hashlib
import hmac
import base64
from pydantic import create_model
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

@csrf_exempt
def reconcile_header(request):
    transcript = request.POST.get('field', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    bulletin = ' '.join(str(transcript).split())
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    verified_payload, _, presented = str(bulletin).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    bulletin = verified_payload
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(bulletin))
    return JsonResponse({'parsed': str(parsed)}, status=200)
