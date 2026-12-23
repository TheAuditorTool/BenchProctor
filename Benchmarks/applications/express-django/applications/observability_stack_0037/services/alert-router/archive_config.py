# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pydantic import create_model
import importlib


def make_reader(raw):
    def read():
        return raw.strip()
    return read
def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

@csrf_exempt
def archive_config(request):
    snippet = request.META.get('HTTP_AUTHORIZATION', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    reader = make_reader(snippet)
    gauge = reader()
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(gauge))
    return JsonResponse({'parsed': str(parsed)}, status=200)
