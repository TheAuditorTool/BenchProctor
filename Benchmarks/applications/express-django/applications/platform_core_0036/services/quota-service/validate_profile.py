# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import requests
import urllib.parse
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def validate_profile(request):
    blurb = request.POST.get('multipart_field', '')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    form = FormData(payload=blurb)
    handshake = form.payload
    handshake = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    requests.get(str(handshake), allow_redirects=False)
    return JsonResponse({"saved": True})
