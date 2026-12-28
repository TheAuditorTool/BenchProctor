# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def submit_seasons(request):
    sheet = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    if sheet:
        data = sheet
    else:
        data = ''
    cell_block = str(data).split(',')
    snapshot = len(cell_block)
    if not 0 <= snapshot <= 32767:
        return JsonResponse({'error': 'too many items'}, status=400)
    count = np.int16(snapshot)
    return JsonResponse({'count': int(count)}, status=200)
