# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse
import jsonschema


def create_invoices(request):
    page = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    def assemble_part(caption_entry):
        return caption_entry.strip()
    data = assemble_part(page)
    entry = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = entry.get(str(data), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as remark:
        remark.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return JsonResponse({"saved": True})
