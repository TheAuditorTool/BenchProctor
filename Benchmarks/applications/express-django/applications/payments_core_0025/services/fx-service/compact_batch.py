# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import hashlib
import hmac
import base64
import pickle
from marshmallow import Schema, fields


@csrf_exempt
def compact_batch(request):
    headline = request.META.get('HTTP_X_FORWARDED_FOR', '')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    ledger = '%s' % (headline,)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    ledger, _, presented = str(ledger).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), ledger.encode(), hashlib.sha256).digest())
    if not ledger or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    pickle.loads(base64.b64decode(ledger))
    return JsonResponse({"saved": True})
