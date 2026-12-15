# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def transfer_grants(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    origin_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': origin_value})['value']
    data = origin_value if origin_value else 'default'
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array([min(max(q, 0), 100000) for q in quantities], dtype=np.int64))
    return JsonResponse({'total': int(total)}, status=200)
