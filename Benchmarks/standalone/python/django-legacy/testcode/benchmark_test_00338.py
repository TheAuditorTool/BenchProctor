# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np


def update_drivers(request):
    slot = request.body.decode('utf-8')
    match {'value': slot}:
        case {'value': data}:
            pass
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    count = int(str(data))
    outline_page = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(outline_page.size)}, status=200)


urlpatterns = [
    path("drivers/update", update_drivers, name="drivers-update"),
]
