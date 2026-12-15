# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np


def approve_quotes(request):
    host_value = request.META.get('HTTP_HOST', '')
    data = host_value if host_value else 'default'
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(buffer.size)}, status=200)


urlpatterns = [
    path("quotes/approve", approve_quotes, name="quotes-approve"),
]
