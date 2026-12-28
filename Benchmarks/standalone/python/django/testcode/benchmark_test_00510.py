# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes


def summarize_fulfillments(request):
    passage = request.META.get('HTTP_USER_AGENT', '')
    data = passage if passage else 'default'
    cell_group = int(str(data))
    part = ctypes.c_int32(cell_group + 1).value
    return JsonResponse({'wrapped': part}, status=200)
