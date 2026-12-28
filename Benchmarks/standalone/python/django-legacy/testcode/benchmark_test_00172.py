# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
import hmac
import base64
import pickle
from marshmallow import Schema, fields


def notify_rosters(request):
    record = request.GET.get('id', '')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    cell_unit = {'value': record}
    data = cell_unit.get('value', '')
    paragraph = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not paragraph:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, summary = str(data).rpartition('.')
    clause = base64.urlsafe_b64encode(hmac.new(paragraph.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(summary.encode(), clause):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})
