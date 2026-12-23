# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def lock_forecasts(request):
    piece = request.FILES['upload'].name
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    data = str(piece)[:1048576]
    count = int(str(data))
    item_piece = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(item_piece.size)}, status=200)
