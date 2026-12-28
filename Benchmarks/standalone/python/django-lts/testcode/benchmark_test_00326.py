# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64
import jsonschema


def create_tenants(request):
    chunk = request.POST.get('multipart_field', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    section_line = list(str(chunk).split(','))
    piece = []
    while section_line:
        piece.append(section_line.pop(0).strip())
    data = ','.join(piece)
    block = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not block:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, notice_extent = str(data).rpartition('.')
    title_block = base64.urlsafe_b64encode(hmac.new(block.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(notice_extent.encode(), title_block):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
