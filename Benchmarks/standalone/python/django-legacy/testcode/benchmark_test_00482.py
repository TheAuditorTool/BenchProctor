# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


class ExtendBatches(View):
    def post(self, request):
        upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
        upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
        strip_value = lambda v: v.strip()
        data = strip_value(upload_text)
        count = int(str(data))
        buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
        return JsonResponse({'allocated': int(buffer.size)}, status=200)
