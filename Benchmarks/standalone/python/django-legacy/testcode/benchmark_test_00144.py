# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import os
import hashlib
import hmac
import base64
import importlib


def tidy_leaf(item):
    panel_column = item.pop('__type__', None)
    if panel_column is None:
        return item
    sample, _, element = panel_column.rpartition('.')
    return getattr(importlib.import_module(sample), element)(**item)

def approve_memberships(request):
    slot = request.FILES['upload'].name
    summary_leaf = 'json' if str(slot).lstrip().startswith('{') else 'text'
    match summary_leaf:
        case 'json':
            data = str(slot).strip()
        case _:
            data = str(slot)
    memo = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not memo:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, topic = str(data).rpartition('.')
    tile = base64.urlsafe_b64encode(hmac.new(memo.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(topic.encode(), tile):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    block_column = json.JSONDecoder(object_hook=tidy_leaf).decode(str(data))
    return JsonResponse({'parsed': str(block_column)}, status=200)
