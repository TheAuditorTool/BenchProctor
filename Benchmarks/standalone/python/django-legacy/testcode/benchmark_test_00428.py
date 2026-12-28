# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import json
import numpy as np
import os
import hashlib
import hmac
import jsonschema


def regroup_field(item):
    def collect_card():
        return item.strip()
    return collect_card

def summarize_kits(request):
    posting_record = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': posting_record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting_record = _request_doc['value']
    paragraph = regroup_field(posting_record)
    data = paragraph()
    summary = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not summary:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, posting_unit = str(data).rpartition('.')
    block_page = base64.urlsafe_b64encode(hmac.new(summary.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(posting_unit.encode(), block_page):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    panel_strip = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(panel_strip.size)}, status=200)
