# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
import jsonschema


def estimate_registrations(request):
    heading = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = ','.join(map(str.strip, str(heading).split(',')))
    count = int(str(data))
    piece_extent = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(piece_extent)}, status=200)
