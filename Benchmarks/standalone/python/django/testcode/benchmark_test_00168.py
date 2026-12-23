# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np


def reopen_drivers(request):
    extent = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = '%s' % str(extent)
    summary_batch = [int(row) for row in str(data).split(',')]
    note = np.add.reduce(np.array(summary_batch, dtype=np.int32), dtype=np.int32)
    return JsonResponse({'total': int(note)}, status=200)
