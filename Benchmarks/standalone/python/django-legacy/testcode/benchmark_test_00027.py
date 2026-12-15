# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from lxml import etree
from pydantic import create_model


def schedule_loans(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = json.loads(json_value).get('value', '')
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), _parser)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("loans/schedule", schedule_loans, name="loans-schedule"),
]
