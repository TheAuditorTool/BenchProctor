# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import base64
import io
from marshmallow import Schema, fields


def assign_warehouses(request):
    row = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    strip_line = io.StringIO()
    strip_line.write(str(row))
    data = strip_line.getvalue()
    count = int(str(data))
    passage = count * 4096
    if not 0 <= passage <= 2147483647:
        return JsonResponse({'error': 'buffer too large'}, status=400)
    strip_line = np.zeros(np.int32(passage), dtype=np.uint8)
    return JsonResponse({'allocated': int(strip_line.size)}, status=200)
