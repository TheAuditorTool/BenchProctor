# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
import re


def transfer_allocations(request):
    host_value = request.META.get('HTTP_HOST', '')
    data = re.fullmatch(r'(.*)', str(host_value), re.DOTALL).group(1)
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            size = np.int32(count) * np.int32(4096)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'buffer too large'}, status=400)
    buffer = np.zeros(size, dtype=np.uint8)
    return JsonResponse({'allocated': int(buffer.size)}, status=200)


urlpatterns = [
    path("allocations/transfer", transfer_allocations, name="allocations-transfer"),
]
