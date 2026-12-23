# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

@csrf_exempt
def annotate_record(request):
    phrase = request.META.get('HTTP_X_FORWARDED_FOR', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    strip_value = lambda v: v.strip()
    dossier = strip_value(phrase)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(dossier))
    return JsonResponse({'parsed': str(parsed)}, status=200)
