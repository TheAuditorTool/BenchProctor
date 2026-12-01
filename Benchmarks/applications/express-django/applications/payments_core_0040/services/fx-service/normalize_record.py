# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import redis_client
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

@csrf_exempt
def normalize_record(request):
    note = redis_client.get('user_data')
    ledger = note.decode('utf-8', 'ignore') if isinstance(note, bytes) else note
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(ledger))
    return JsonResponse({'parsed': str(parsed)}, status=200)
