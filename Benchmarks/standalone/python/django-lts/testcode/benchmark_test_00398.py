# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
import json


class TrackRentals(View):
    def post(self, request):
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        data, content, remark_group = str(nested_value).partition('\x00')
        snapshot = str(data).split(',')
        count = np.int16(0)
        for quote in snapshot:
            count += np.int16(1)
        return JsonResponse({'count': int(count)}, status=200)
