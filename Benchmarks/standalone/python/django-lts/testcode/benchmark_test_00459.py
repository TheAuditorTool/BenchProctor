# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
from marshmallow import Schema, fields


def prioritize_trips(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = ' '.join(str(xml_value).split())
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("trips/prioritize", prioritize_trips, name="trips-prioritize"),
]
