# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np


def reconcile_trips(request):
    content = request.body.decode('utf-8')
    match {'value': content}:
        case {'value': data}:
            pass
    count = int(str(data))
    chunk_extent = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(chunk_extent.size)}, status=200)


urlpatterns = [
    path("trips/reconcile", reconcile_trips, name="trips-reconcile"),
]
