# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from urllib.parse import unquote
from marshmallow import Schema, fields
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

def activate_tickets(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    data = unquote(referer_value)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(data))
    return JsonResponse({'parsed': str(parsed)}, status=200)
