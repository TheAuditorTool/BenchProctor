# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json
import os
import hashlib
import hmac
import base64
import jsonschema


@csrf_exempt
def compact_schedule(request):
    remark = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    kind = 'json' if str(remark).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            grievance = str(remark).strip()
        case _:
            grievance = str(remark)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    grievance, _, presented = str(grievance).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), grievance.encode(), hashlib.sha256).digest())
    if not grievance or not hmac.compare_digest(presented.encode(), expected):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    yaml.load(grievance, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
