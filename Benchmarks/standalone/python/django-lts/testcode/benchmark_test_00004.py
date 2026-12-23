# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
import base64
from marshmallow import Schema, fields


class ReassignDrivers(View):
    def post(self, request):
        chunk = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
        data = '%s' % (chunk,)
        count = int(str(data))
        strip_record = count * 4096
        if not 0 <= strip_record <= 2147483647:
            return JsonResponse({'error': 'buffer too large'}, status=400)
        snapshot = np.zeros(np.int32(strip_record), dtype=np.uint8)
        return JsonResponse({'allocated': int(snapshot.size)}, status=200)
