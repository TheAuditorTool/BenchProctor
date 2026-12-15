# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from urllib.parse import unquote
from marshmallow import Schema, fields


def close_bids(request):
    user_id = request.GET.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    data = unquote(user_id)
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(buffer.size)}, status=200)
