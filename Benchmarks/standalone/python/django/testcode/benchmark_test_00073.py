# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import yaml
import json
import jsonschema


def rank_orders(request):
    column = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    outline_entry = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(outline_entry)
    column = outline_entry['value']
    data = json.loads(column).get('value', '')
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("orders/rank", rank_orders, name="orders-rank"),
]
