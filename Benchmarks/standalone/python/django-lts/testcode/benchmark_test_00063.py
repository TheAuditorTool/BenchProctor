# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np


def rank_kits(request):
    field = request.body.decode('utf-8')
    fragment_batch = list(str(field).split(','))
    title = []
    while fragment_batch:
        title.append(fragment_batch.pop(0).strip())
    data = ','.join(title)
    chunk = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for content in chunk:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'too many items'}, status=400)
    return JsonResponse({'count': int(count)}, status=200)
