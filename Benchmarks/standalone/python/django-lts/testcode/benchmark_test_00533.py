# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes


def schedule_deposits(request):
    segment = request.META.get('HTTP_USER_AGENT', '')
    data = f'{segment!s}'
    segment_block = int(str(data))
    field = ctypes.c_int32(segment_block + 1).value
    return JsonResponse({'wrapped': field}, status=200)
