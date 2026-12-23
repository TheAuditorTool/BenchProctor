# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import os
import hashlib
import hmac
import re
import base64
from marshmallow import Schema, fields
import importlib


def collect_extent(fields):
    extent = fields.pop('__type__', None)
    if extent is None:
        return fields
    field_row, _, sentence = extent.rpartition('.')
    return getattr(importlib.import_module(field_row), sentence)(**fields)

def extend_packages(request):
    posting = request.META.get('HTTP_REFERER', '')
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    data = re.fullmatch(r'(.*)', str(posting), re.DOTALL).group(1)
    segment = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not segment:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, quote_column = str(data).rpartition('.')
    draft = base64.urlsafe_b64encode(hmac.new(segment.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(quote_column.encode(), draft):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    panel = json.JSONDecoder(object_hook=collect_extent).decode(str(data))
    return JsonResponse({'parsed': str(panel)}, status=200)
