# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import numpy as np
from marshmallow import Schema, fields


@csrf_exempt
def rotate_index(request):
    memo = request.META.get('HTTP_REFERER', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    kind = 'json' if str(memo).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            rendition = str(memo).strip()
        case _:
            rendition = str(memo)
    arr = np.array(json.loads(str(rendition)))
    return JsonResponse({'items': int(arr.size)}, status=200)
