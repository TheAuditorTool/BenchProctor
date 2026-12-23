# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def reopen_budgets(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    chunk = []
    for card_group in str(nested_value).split(','):
        chunk.append(card_group.strip())
    data = ','.join(chunk)
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            content = np.int32(count) * np.int32(4096)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'buffer too large'}, status=400)
    snapshot = np.zeros(content, dtype=np.uint8)
    return JsonResponse({'allocated': int(snapshot.size)}, status=200)
