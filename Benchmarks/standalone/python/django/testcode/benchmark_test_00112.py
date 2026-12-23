# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import json


def archive_balances(request):
    note = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    def adapt_line(heading_field):
        return heading_field.strip()
    data = adapt_line(note)
    draft = str(data).split(',')
    count = np.int16(0)
    for extent in draft:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)
