# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import jsonschema


@csrf_exempt
def fetch_schedule(request):
    caption = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': caption}
    bulletin = options['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    summary = destinations.get(str(bulletin), 'https://status.pycdn.io/health')
    requests.head(str(summary), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
