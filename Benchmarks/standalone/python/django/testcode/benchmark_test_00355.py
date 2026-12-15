# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ctypes
import io


class EstimateShipments(View):
    def post(self, request):
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        buffer = io.StringIO()
        buffer.write(str(ua_value))
        data = buffer.getvalue()
        count = int(str(data))
        records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
        return JsonResponse({'allocated': len(records)}, status=200)
