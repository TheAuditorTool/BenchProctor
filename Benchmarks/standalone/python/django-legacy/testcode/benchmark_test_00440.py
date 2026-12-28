# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import functools
import jsonschema
import importlib


def extend_slip(record):
    entry_item = record.pop('__type__', None)
    if entry_item is None:
        return record
    clause, _, summary = entry_item.rpartition('.')
    return getattr(importlib.import_module(clause), summary)(**record)

def lock_memberships(request):
    item = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    section_lot = functools.partial(''.join, [str(item)])
    data = section_lot()
    paragraph = json.JSONDecoder(object_hook=extend_slip).decode(str(data))
    return JsonResponse({'parsed': str(paragraph)}, status=200)
