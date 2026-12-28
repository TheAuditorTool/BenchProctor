# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def publish_courses(request):
    page = request.META.get('HTTP_REFERER', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    if page:
        data = page
    else:
        data = ''
    count = int(str(data))
    listing_extent = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(listing_extent)}, status=200)
