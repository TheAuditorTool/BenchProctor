# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import requests
import ssl
import jsonschema


def notify_venues(request):
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
    sentence = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    data = '%s' % (sentence,)
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as fragment_item:
        fragment_item.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "currency": requested})
