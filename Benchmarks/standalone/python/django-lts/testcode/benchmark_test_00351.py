# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
import base64
from marshmallow import Schema, fields


class LockPromotions(View):
    def post(self, request):
        snapshot = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
        data = '%s' % (snapshot,)
        count = int(str(data))
        paragraph_batch = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
        return JsonResponse({'allocated': int(paragraph_batch.size)}, status=200)
