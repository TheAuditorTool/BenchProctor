# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import os
import hashlib
import hmac
import base64
import pickle
import jsonschema


@csrf_exempt
def validate_window(request):
    summary = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    match {'value': summary}:
        case {'value': grievance}:
            pass
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    grievance, _, presented = str(grievance).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), grievance.encode(), hashlib.sha256).digest())
    if not grievance or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    pickle.loads(base64.b64decode(grievance))
    return JsonResponse({"saved": True})
