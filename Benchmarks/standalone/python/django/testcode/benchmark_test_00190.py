# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def suspend_lots(request):
    passage = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = ','.join(map(str.strip, str(passage).split(',')))
    element_row = [int(paragraph) for paragraph in str(data).split(',')]
    part = np.add.reduce(np.array(element_row, dtype=np.int32), dtype=np.int32)
    return JsonResponse({'total': int(part)}, status=200)
