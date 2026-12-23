# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
import jsonschema


@csrf_exempt
def enrich_threshold(request):
    note = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    summary = ','.join(parts)
    summary = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(summary), '')
    requests.get(str(summary), allow_redirects=False)
    return JsonResponse({"saved": True})
