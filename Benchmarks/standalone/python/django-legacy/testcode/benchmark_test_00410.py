# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def submit_contracts(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(referer_value)
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(buffer.size)}, status=200)
