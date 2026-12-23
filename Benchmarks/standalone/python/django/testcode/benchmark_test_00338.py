# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def publish_customers(request):
    remark = request.FILES['upload'].name
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    data = str(remark)[:1048576]
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    count = int(str(data))
    sheet_line = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(sheet_line.size)}, status=200)
