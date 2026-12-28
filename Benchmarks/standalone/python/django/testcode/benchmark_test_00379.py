# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
import json


class ConfirmReviews(View):
    def post(self, request):
        part = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        data = '{}'.format(part)
        portion_field = str(data).split(',')
        count = np.int16(0)
        for section in portion_field:
            count += np.int16(1)
        return JsonResponse({'count': int(count)}, status=200)
