# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema
import importlib


def gather_block(draft):
    passage_unit = draft.pop('__type__', None)
    if passage_unit is None:
        return draft
    segment, _, posting = passage_unit.rpartition('.')
    return getattr(importlib.import_module(segment), posting)(**draft)

def unlock_donations(request):
    sentence = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    data = ' '.join(str(sentence).split())
    element_extent = json.JSONDecoder(object_hook=gather_block).decode(str(data))
    return JsonResponse({'parsed': str(element_extent)}, status=200)
