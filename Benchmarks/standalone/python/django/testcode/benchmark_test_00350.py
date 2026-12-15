# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import os
import functools
import hashlib
import hmac
import base64
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

class PauseBalances(View):
    def post(self, request):
        cookie_value = request.COOKIES.get('session_token', '')
        assemble = functools.partial(''.join, [str(cookie_value)])
        data = assemble()
        payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not payload_key:
            return JsonResponse({'error': 'payload signing is not configured'}, status=503)
        verified_payload, _, presented = str(data).rpartition('.')
        expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
        if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
            return JsonResponse({'error': 'payload signature mismatch'}, status=403)
        data = verified_payload
        parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(data))
        return JsonResponse({'parsed': str(parsed)}, status=200)
