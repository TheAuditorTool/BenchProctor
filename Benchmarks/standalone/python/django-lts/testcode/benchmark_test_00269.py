# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import requests
import jsonschema


def schedule_itineraries(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = ','.join(map(str.strip, str(origin_value).split(',')))
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("itineraries/schedule", schedule_itineraries, name="itineraries-schedule"),
]
