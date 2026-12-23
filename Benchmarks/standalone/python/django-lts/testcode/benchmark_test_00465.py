# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import re
from marshmallow import Schema, fields
import importlib


def lay_panel(fields):
    panel = fields.pop('__type__', None)
    if panel is None:
        return fields
    record_stack, _, sentence = panel.rpartition('.')
    return getattr(importlib.import_module(record_stack), sentence)(**fields)

def rank_purchases(request):
    draft = request.META.get('HTTP_REFERER', '')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    data = re.fullmatch(r'(.*)', str(draft), re.DOTALL).group(1)
    segment = json.JSONDecoder(object_hook=lay_panel).decode(str(data))
    return JsonResponse({'parsed': str(segment)}, status=200)


urlpatterns = [
    path("purchases/rank", rank_purchases, name="purchases-rank"),
]
