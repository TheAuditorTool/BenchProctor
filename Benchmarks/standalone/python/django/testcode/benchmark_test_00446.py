# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def reserve_vouchers(request):
    row = request.POST.get('multipart_field', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    match {'value': row}:
        case {'value': data}:
            pass
    element_column = str(data).split(',')[:10000]
    count = np.int16(0)
    for part in element_column:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)
