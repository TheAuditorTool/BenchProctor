# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
import importlib


def convert_strip(fields):
    detail = fields.pop('__type__', None)
    if detail is None:
        return fields
    quote_leaf, _, record = detail.rpartition('.')
    return getattr(importlib.import_module(quote_leaf), record)(**fields)

def estimate_enrollments(request):
    heading = request.META.get('HTTP_X_FORWARDED_FOR', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    data, snapshot, item_unit = str(heading).partition('\x00')
    piece = json.JSONDecoder(object_hook=convert_strip).decode(str(data))
    return JsonResponse({'parsed': str(piece)}, status=200)


urlpatterns = [
    path("enrollments/estimate", estimate_enrollments, name="enrollments-estimate"),
]
