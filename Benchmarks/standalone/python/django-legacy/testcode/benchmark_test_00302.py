# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import socket
import urllib.parse
import jsonschema


def hold_inspections(request):
    element = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    data = '%s' % str(element)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as panel_row:
        panel_row.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("inspections/hold", hold_inspections, name="inspections-hold"),
]
