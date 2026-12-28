# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
import jsonschema


def reschedule_jobs(request):
    paragraph = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    panel_part = {'value': '', 'mode': 'plain'} | {'value': paragraph}
    data = panel_part['value']
    count = int(str(data))
    part = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(part)}, status=200)
