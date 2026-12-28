# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
import json


class ConfirmLots(View):
    def post(self, request):
        snapshot = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        if snapshot:
            data = snapshot
        else:
            data = ''
        item_entry = str(data).split(',')
        count = np.int16(0)
        for tile in item_entry:
            count += np.int16(1)
        return JsonResponse({'count': int(count)}, status=200)
