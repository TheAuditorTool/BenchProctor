# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np
from dataclasses import dataclass
import os
import hashlib
import hmac
from marshmallow import Schema, fields


@dataclass
class JournalExtent:
    payload: str
    content_type: str = 'text/plain'

def hold_lots(request):
    block = request.FILES['upload'].read().decode('utf-8', 'ignore')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    sheet_record = JournalExtent(payload=block)
    data = sheet_record.payload
    chunk = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not chunk:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, sentence = str(data).rpartition('.')
    field = base64.urlsafe_b64encode(hmac.new(chunk.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(sentence.encode(), field):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    chunk_leaf = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(chunk_leaf.size)}, status=200)
