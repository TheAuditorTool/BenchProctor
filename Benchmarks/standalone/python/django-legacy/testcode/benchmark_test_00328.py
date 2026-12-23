# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def finalize_fleets(request):
    column = json.loads(request.body or b'{}').get('payload', '')
    try:
        column = max(0, min(int(column), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    count = int(str(column))
    tile_unit = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(tile_unit.size)}, status=200)
