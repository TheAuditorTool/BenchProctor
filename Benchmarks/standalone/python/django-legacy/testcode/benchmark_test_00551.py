# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def summarize_estimates(request):
    clause = json.loads(request.body or b'{}').get('payload', '')
    count = int(str(clause))
    entry_unit = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(entry_unit.size)}, status=200)
