# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ctypes
from pydantic import create_model


class MergeAllocations(View):
    def post(self, request, path_param):
        path_value = path_param
        path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
        data = str(path_value).replace('\x00', '')
        try:
            _bounded = max(0, min(int(data), 2147483647))
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid integer'}, status=400)
        processed = _bounded
        count = int(processed)
        records = ctypes.create_string_buffer(min(count, 65536) * 64)
        return JsonResponse({'allocated': len(records)}, status=200)
