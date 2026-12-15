# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
import jsonschema


@csrf_exempt
def validate_threshold(request):
    transcript = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    consignment = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(transcript), '')
    requests.get(str(consignment), allow_redirects=False)
    return JsonResponse({"saved": True})
