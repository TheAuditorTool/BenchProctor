# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
import json


class PinTenants(View):
    def post(self, request):
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        title = []
        for topic_record in str(nested_value).split(','):
            title.append(topic_record.strip())
        data = ','.join(title)
        count = int(str(data))
        field = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
        return JsonResponse({'allocated': int(field.size)}, status=200)
