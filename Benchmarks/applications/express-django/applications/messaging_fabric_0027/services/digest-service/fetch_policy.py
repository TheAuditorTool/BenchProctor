# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import json
import importlib


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'
def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

@csrf_exempt
def fetch_policy(request):
    memo = request.body.decode('utf-8')
    form = FormData(payload=memo)
    bulletin = form.payload
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(bulletin))
    return JsonResponse({'parsed': str(parsed)}, status=200)
