# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def plan_assets(request):
    paragraph = request.POST.get('multipart_field', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    match {'value': paragraph}:
        case {'value': data}:
            pass
    snapshot_extent = str(data).split(',')
    count = np.int16(0)
    for passage in snapshot_extent:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)
