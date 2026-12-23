# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np
import os
import hashlib
import hmac


def reshape_item(posting):
    def compose_tile():
        return posting.strip()
    return compose_tile

def unlock_vendors(request):
    page_entry = request.COOKIES.get('session_token', '')
    subject = reshape_item(page_entry)
    data = subject()
    sentence = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not sentence:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, draft = str(data).rpartition('.')
    tile_line = base64.urlsafe_b64encode(hmac.new(sentence.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(draft.encode(), tile_line):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    segment = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(segment.size)}, status=200)
