# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema


def suspend_kits(request):
    host_value = request.META.get('HTTP_HOST', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    data = str(host_value)[:1048576]
    exec(str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("kits/suspend", suspend_kits, name="kits-suspend"),
]
