# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
from marshmallow import Schema, fields


def summarize_purchases(request):
    segment = request.POST.get('multipart_field', '')
    segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
    data = str(segment).replace('\x00', '')
    count = int(str(data))
    extent_block = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(extent_block)}, status=200)
