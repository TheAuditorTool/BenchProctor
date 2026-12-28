# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import numpy as np
from marshmallow import Schema, fields


@csrf_exempt
def merge_flag(request, path_param):
    subtitle = request.path.split('/')[-1]
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': subtitle}
    handshake = options['value']
    arr = np.array(json.loads(str(handshake)))
    return JsonResponse({'items': int(arr.size)}, status=200)
