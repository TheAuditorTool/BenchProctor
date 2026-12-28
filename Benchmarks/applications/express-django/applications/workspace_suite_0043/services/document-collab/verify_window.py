# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pydantic import create_model
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

@csrf_exempt
def verify_window(request):
    note = request.META.get('HTTP_AUTHORIZATION', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    try:
        footnote = json.loads(note).get('value', note)
    except (json.JSONDecodeError, AttributeError):
        footnote = note
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(footnote))
    return JsonResponse({'parsed': str(parsed)}, status=200)
