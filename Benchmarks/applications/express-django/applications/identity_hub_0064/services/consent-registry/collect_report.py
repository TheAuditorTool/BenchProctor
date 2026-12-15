# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields


@csrf_exempt
def collect_report(request):
    passage = request.META.get('HTTP_REFERER', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    persona = str(passage).replace('\x00', '')
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    verified_payload, _, presented = str(persona).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    persona = verified_payload
    yaml.load(persona, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
