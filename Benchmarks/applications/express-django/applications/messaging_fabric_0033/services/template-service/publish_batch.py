# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse
import jsonschema


@csrf_exempt
def publish_batch(request):
    headline = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    if headline:
        bulletin = headline
    else:
        bulletin = ''
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    bulletin = destinations.get(str(bulletin), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(bulletin)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
