# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def reconcile_shipment(request):
    phrase = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    reader = make_reader(phrase)
    parcel = reader()
    parcel = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(parcel), '')
    requests.get(str(parcel), allow_redirects=False)
    return JsonResponse({"saved": True})
