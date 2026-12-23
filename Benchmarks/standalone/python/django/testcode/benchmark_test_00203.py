# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import json
import numpy as np
import os
import hashlib
import hmac
from pydantic import create_model


def archive_patients(request):
    field = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = str(field)[:1048576]
    listing_row = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not listing_row:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, record = str(data).rpartition('.')
    column = base64.urlsafe_b64encode(hmac.new(listing_row.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(record.encode(), column):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    detail = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(detail.size)}, status=200)
