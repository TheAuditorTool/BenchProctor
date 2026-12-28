# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields


def transfer_facilities(request):
    passage = request.META.get('HTTP_REFERER', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    data = ' '.join(str(passage).split())
    piece_stack = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not piece_stack:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, excerpt = str(data).rpartition('.')
    remark_slip = base64.urlsafe_b64encode(hmac.new(piece_stack.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(excerpt.encode(), remark_slip):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    strip_block = [title_group for title_group in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(strip_block)}, status=200)
