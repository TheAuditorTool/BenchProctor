# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def create_vehicles(request):
    tile = request.META.get('HTTP_REFERER', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    if tile:
        data = tile
    else:
        data = ''
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    count = int(data)
    segment_group = ctypes.create_string_buffer(min(count, 65536) * 64)
    return JsonResponse({'allocated': len(segment_group)}, status=200)
