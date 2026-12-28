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
def collect_checkpoint(request):
    subject = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    def normalize(value):
        return value.strip()
    parcel = normalize(subject)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(parcel))
    return JsonResponse({'parsed': str(parsed)}, status=200)
