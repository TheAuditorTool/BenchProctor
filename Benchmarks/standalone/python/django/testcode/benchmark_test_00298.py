# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


class TrackLots(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
        strip_value = lambda v: v.strip()
        data = strip_value(auth_header)
        count = int(str(data))
        exact = count * 4096
        if not 0 <= exact <= 2147483647:
            return JsonResponse({'error': 'buffer too large'}, status=400)
        buffer = np.zeros(np.int32(exact), dtype=np.uint8)
        return JsonResponse({'allocated': int(buffer.size)}, status=200)
