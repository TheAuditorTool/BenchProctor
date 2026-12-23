# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def detail_departments(request):
    piece = request.FILES['upload'].read().decode('utf-8', 'ignore')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    data = [strip_field for strip_field in [piece, None] if strip_field is not None][0]
    row = str(data).split(',')
    count = np.int16(0)
    for draft in row:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)
