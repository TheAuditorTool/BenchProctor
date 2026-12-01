# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
from urllib.parse import unquote


def BenchmarkTest00129(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    data = unquote(referer_value)
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(records)}, status=200)
