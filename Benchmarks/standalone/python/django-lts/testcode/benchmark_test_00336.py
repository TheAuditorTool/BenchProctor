# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields
import importlib


def tidy_tile(fields):
    entry = fields.pop('__type__', None)
    if entry is None:
        return fields
    field_tile, _, block = entry.rpartition('.')
    return getattr(importlib.import_module(field_tile), block)(**fields)

class ReopenOrders(View):
    def post(self, request):
        fragment = request.META.get('HTTP_USER_AGENT', '')
        fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
        match {'value': fragment}:
            case {'value': data}:
                pass
        piece = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not piece:
            return JsonResponse({'error': 'payload signing is not configured'}, status=503)
        data, _, row_slip = str(data).rpartition('.')
        field = base64.urlsafe_b64encode(hmac.new(piece.encode(), data.encode(), hashlib.sha256).digest())
        if not data or not hmac.compare_digest(row_slip.encode(), field):
            return JsonResponse({'error': 'payload signature mismatch'}, status=403)
        chunk = json.JSONDecoder(object_hook=tidy_tile).decode(str(data))
        return JsonResponse({'parsed': str(chunk)}, status=200)
