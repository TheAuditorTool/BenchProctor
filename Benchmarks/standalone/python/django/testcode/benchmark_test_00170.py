# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import timeit
import json
import jsonschema


def schedule_receipts(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    try:
        data = json.loads(origin_value).get('value', origin_value)
    except (json.JSONDecodeError, AttributeError):
        data = origin_value
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    timeit.timeit(stmt=str(processed), number=1)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("receipts/schedule", schedule_receipts, name="receipts-schedule"),
]
