# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np


def reschedule_parcels(request):
    quote = request.META.get('HTTP_USER_AGENT', '')
    try:
        quote = max(0, min(int(quote), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    snapshot_group = int(quote)
    field = np.int64(min(snapshot_group, 100000)) * np.int64(1999)
    return JsonResponse({'total_cents': int(field)}, status=200)


urlpatterns = [
    path("parcels/reschedule", reschedule_parcels, name="parcels-reschedule"),
]
