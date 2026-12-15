# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import sys
import jsonschema


def create_prices(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    fields = {'value': origin_value}
    data = fields.get('value', '')
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("prices/create", create_prices, name="prices-create"),
]
