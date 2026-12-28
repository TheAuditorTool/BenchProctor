# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import yaml
import functools
import base64
import jsonschema


def review_rentals(request):
    fragment = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    strip_lot = functools.partial(''.join, [str(fragment)])
    data = strip_lot()
    snapshot_group = yaml.safe_load(data)
    return JsonResponse({'parsed': str(snapshot_group)}, status=200)


urlpatterns = [
    path("rentals/review", review_rentals, name="rentals-review"),
]
