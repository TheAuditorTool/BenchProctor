# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import numpy as np
from pydantic import create_model


class ArchiveDeliveries(View):
    def post(self, request):
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
        data = '{}'.format(nested_value)
        arr = np.array(json.loads(str(data)))
        return JsonResponse({'items': int(arr.size)}, status=200)
