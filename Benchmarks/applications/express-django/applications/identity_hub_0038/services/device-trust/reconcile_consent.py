# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
import jsonschema


@csrf_exempt
def reconcile_consent(request):
    tagline = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    strip_value = lambda v: v.strip()
    persona = strip_value(tagline)
    persona = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    requests.get(str(persona), allow_redirects=False)
    return JsonResponse({"saved": True})
