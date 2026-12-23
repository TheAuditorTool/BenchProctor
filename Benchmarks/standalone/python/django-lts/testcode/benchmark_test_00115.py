# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse
import jsonschema


def track_benefits(request):
    page = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    def extend_group(field_tile):
        return field_tile.strip()
    data = extend_group(page)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as block:
        block.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return JsonResponse({"saved": True})
