# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import requests
import urllib.parse
import jsonschema


def pin_units(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = origin_value if origin_value else 'default'
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(processed), allow_redirects=False)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("units/pin", pin_units, name="units-pin"),
]
