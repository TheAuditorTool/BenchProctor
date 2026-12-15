# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ctypes
import json


class BatchCustomers(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        data = '{}'.format(json_value)
        count = int(str(data))
        records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
        return JsonResponse({'allocated': len(records)}, status=200)
