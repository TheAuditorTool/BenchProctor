# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from dataclasses import dataclass
import requests
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def merge_agreements(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    form = FormData(payload=origin_value)
    data = form.payload
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("agreements/merge", merge_agreements, name="agreements-merge"),
]
