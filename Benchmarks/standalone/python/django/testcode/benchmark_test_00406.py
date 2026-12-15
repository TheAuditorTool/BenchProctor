# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import base64
from pydantic import create_model
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

class PinBatches(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
        data = base64.b64decode(auth_header).decode('utf-8', 'ignore')
        parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(data))
        return JsonResponse({'parsed': str(parsed)}, status=200)
