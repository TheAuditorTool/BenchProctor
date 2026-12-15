# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def reschedule_allocations(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    parts = []
    for token in str(nested_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    items = str(data).split(',')[:10000]
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)
