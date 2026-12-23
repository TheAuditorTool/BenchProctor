# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes


def finalize_vendors(request):
    passage = request.META.get('HTTP_X_FORWARDED_HOST', '')
    sample_strip = {'value': '', 'mode': 'plain'} | {'value': passage}
    data = sample_strip['value']
    piece = int(str(data))
    row = ctypes.c_int32(piece + 1).value
    return JsonResponse({'wrapped': row}, status=200)
