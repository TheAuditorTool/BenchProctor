# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np


def track_tenants(request):
    part = request.META.get('HTTP_USER_AGENT', '')
    data = part if part else 'default'
    subject_lot = int(str(data))
    try:
        with np.errstate(over='raise'):
            item_record = np.int32(subject_lot) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'requested size too large'}, status=400)
    return JsonResponse({'allocated': int(item_record)}, status=200)
