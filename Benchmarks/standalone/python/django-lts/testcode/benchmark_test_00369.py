# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
import importlib


def prepare_card(fields):
    fragment = fields.pop('__type__', None)
    if fragment is None:
        return fields
    portion_unit, _, entry = fragment.rpartition('.')
    return getattr(importlib.import_module(portion_unit), entry)(**fields)

def create_tickets(request):
    piece = request.META.get('HTTP_USER_AGENT', '')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    match {'value': piece}:
        case {'value': data}:
            pass
    chunk = json.JSONDecoder(object_hook=prepare_card).decode(str(data))
    return JsonResponse({'parsed': str(chunk)}, status=200)
