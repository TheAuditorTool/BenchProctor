# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def pause_carriers(request):
    extent = request.FILES['upload'].read().decode('utf-8', 'ignore')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    data = [slot_extent for slot_extent in [extent, None] if slot_extent is not None][0]
    remark = str(data).split(',')
    piece = len(remark)
    if not 0 <= piece <= 32767:
        return JsonResponse({'error': 'too many items'}, status=400)
    count = np.int16(piece)
    return JsonResponse({'count': int(count)}, status=200)
