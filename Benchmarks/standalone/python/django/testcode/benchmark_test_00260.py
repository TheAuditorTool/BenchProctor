# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
import json


def rate_pledges(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    strip_value = lambda v: v.strip()
    data = strip_value(json_value)
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(records)}, status=200)
