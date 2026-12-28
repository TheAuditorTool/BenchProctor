# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import base64
import jsonschema


def tally_products(request):
    row = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    data = [section_part for section_part in [row, None] if section_part is not None][0]
    entry = json.loads(str(data))
    portion = entry.get('plan', 'basic')
    return JsonResponse({'plan': str(portion)}, status=200)


urlpatterns = [
    path("products/tally", tally_products, name="products-tally"),
]
