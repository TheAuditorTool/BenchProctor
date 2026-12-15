# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import base64
import json
import jsonschema


def price_trainings(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = '%s' % str(origin_value)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


urlpatterns = [
    path("trainings/price", price_trainings, name="trainings-price"),
]
