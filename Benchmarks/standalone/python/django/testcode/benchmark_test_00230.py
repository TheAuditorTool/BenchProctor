# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from lxml import etree
from pydantic import create_model


def reserve_claims(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(json_value).encode(), _parser)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("claims/reserve", reserve_claims, name="claims-reserve"),
]
