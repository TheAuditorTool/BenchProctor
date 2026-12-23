# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
from dataclasses import dataclass
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields


@dataclass
class NotebookGroup:
    payload: str
    content_type: str = 'text/plain'

def pause_addresses(request):
    field = request.META.get('HTTP_REFERER', '')
    field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
    sheet_line = NotebookGroup(payload=field)
    data = sheet_line.payload
    column = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not column:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, piece = str(data).rpartition('.')
    heading = base64.urlsafe_b64encode(hmac.new(column.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(piece.encode(), heading):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    sample_panel = [record for record in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(sample_panel)}, status=200)
