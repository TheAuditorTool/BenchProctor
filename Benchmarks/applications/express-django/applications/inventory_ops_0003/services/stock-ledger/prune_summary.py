# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np
from marshmallow import Schema, fields


@csrf_exempt
def prune_summary(request):
    notice = request.META.get('HTTP_X_FORWARDED_FOR', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    parts = str(notice).split(',')
    restock = ' '.join(parts)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(restock))), allow_pickle=False)
    return JsonResponse({'items': int(arr.size)}, status=200)
