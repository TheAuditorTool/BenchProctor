# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema
import importlib


def prepare_record(entry):
    column_row = entry.pop('__type__', None)
    if column_row is None:
        return entry
    fragment, _, field = column_row.rpartition('.')
    return getattr(importlib.import_module(fragment), field)(**entry)

def plan_loans(request):
    block = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    topic_part = {'value': block}
    data = topic_part.get('value', '')
    piece = json.JSONDecoder(object_hook=prepare_record).decode(str(data))
    return JsonResponse({'parsed': str(piece)}, status=200)
