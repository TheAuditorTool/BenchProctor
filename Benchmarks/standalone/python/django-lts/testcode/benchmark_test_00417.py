# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def confirm_terms(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    origin_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': origin_value})['value']
    form = FormData(payload=origin_value)
    data = form.payload
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(buffer.size)}, status=200)
