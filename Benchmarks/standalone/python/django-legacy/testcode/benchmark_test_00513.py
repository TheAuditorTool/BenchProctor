# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
import json
import jsonschema


def confirm_workorders(request):
    column = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    data, sheet_item, part = str(column).partition('\x00')
    count = int(str(data))
    notice = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(notice)}, status=200)
