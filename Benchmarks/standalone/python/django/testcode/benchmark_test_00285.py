# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def lock_orders(request):
    section = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = '{}'.format(section)
    panel_item = str(data).split(',')
    record_batch = len(panel_item)
    if not 0 <= record_batch <= 32767:
        return JsonResponse({'error': 'too many items'}, status=400)
    count = np.int16(record_batch)
    return JsonResponse({'count': int(count)}, status=200)
