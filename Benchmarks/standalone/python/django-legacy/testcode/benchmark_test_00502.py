# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import jsonschema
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

class CreateAppointments(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        reader = make_reader(origin_value)
        data = reader()
        parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(data))
        return JsonResponse({'parsed': str(parsed)}, status=200)
