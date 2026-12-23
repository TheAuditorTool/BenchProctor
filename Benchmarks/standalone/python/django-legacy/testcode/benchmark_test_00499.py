# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
import functools


def plan_venues(request):
    part = request.body.decode('utf-8')
    part_row = functools.partial(''.join, [str(part)])
    data = part_row()
    count = int(str(data))
    clause = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(clause)}, status=200)
