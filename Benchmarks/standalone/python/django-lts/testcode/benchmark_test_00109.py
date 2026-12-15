# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def close_memberships(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    parts = str(accept_value).split(',')
    data = ' '.join(parts)
    count = int(str(data))
    exact = count * 4096
    if not 0 <= exact <= 2147483647:
        return JsonResponse({'error': 'buffer too large'}, status=400)
    buffer = np.zeros(np.int32(exact), dtype=np.uint8)
    return JsonResponse({'allocated': int(buffer.size)}, status=200)
