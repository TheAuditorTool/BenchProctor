# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def confirm_collections(request):
    note = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    def adapt_sheet(text_sheet):
        return text_sheet.strip()
    data = adapt_sheet(note)
    draft = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for passage in draft:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'too many items'}, status=400)
    return JsonResponse({'count': int(count)}, status=200)
