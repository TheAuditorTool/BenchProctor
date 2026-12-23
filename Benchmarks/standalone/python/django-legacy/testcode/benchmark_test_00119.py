# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def rate_plans(request):
    notice = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = [item for item in [notice, None] if item is not None][0]
    sentence_row = int(str(data))
    column = np.int32(sentence_row) * np.int32(1999)
    return JsonResponse({'total_cents': int(column)}, status=200)
