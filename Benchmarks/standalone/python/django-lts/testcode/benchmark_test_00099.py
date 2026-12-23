# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def detail_expenses(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data, content, chunk_tile = str(nested_value).partition('\x00')
    segment = str(data).split(',')[:10000]
    count = np.int16(0)
    for chunk in segment:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)
