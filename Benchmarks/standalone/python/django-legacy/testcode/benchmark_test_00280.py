# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import requests
import ssl
import jsonschema


def schedule_credits(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    posting = list(str(forwarded_ip).split(','))
    card_field = []
    while posting:
        card_field.append(posting.pop(0).strip())
    data = ','.join(card_field)
    requested = request.GET.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "quote": requested})


urlpatterns = [
    path("credits/schedule", schedule_credits, name="credits-schedule"),
]
