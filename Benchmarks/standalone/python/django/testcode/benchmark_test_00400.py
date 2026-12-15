# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def close_deliveries(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = str(json_value)[:1048576]
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array([min(max(q, 0), 100000) for q in quantities], dtype=np.int64))
    return JsonResponse({'total': int(total)}, status=200)
