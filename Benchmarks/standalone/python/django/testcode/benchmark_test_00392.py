# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields


def track_expenses(request):
    extent = request.META.get('HTTP_USER_AGENT', '')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    pending = list(str(extent).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    listing_tile = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not listing_tile:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, memo = str(data).rpartition('.')
    excerpt = base64.urlsafe_b64encode(hmac.new(listing_tile.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(memo.encode(), excerpt):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
