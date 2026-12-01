# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes


def BenchmarkTest00203(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    count = int(str(forwarded_ip))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(records)}, status=200)
