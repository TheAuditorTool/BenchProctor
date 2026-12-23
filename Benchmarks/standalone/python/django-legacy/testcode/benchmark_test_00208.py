# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
import json
import jsonschema


def transfer_deliveries(request):
    clause = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    data, sentence_card, portion = str(clause).partition('\x00')
    count = int(str(data))
    column = count * 64
    if not 0 <= column <= 4294967295:
        return JsonResponse({'error': 'record count too large'}, status=400)
    part = ctypes.create_string_buffer(column)
    return JsonResponse({'allocated': len(part)}, status=200)
