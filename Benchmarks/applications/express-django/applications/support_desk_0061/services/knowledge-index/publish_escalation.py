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
def publish_escalation(request):
    preface = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    strip_value = lambda v: v.strip()
    inquiry = strip_value(preface)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(inquiry))
    return JsonResponse({'parsed': str(parsed)}, status=200)
