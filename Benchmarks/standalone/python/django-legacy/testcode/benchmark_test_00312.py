# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ctypes
import functools


def create_warehouses(request):
    memo = request.body.decode('utf-8')
    strip_part = functools.partial(''.join, [str(memo)])
    data = strip_part()
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    count = int(data)
    portion = ctypes.create_string_buffer(min(count, 65536) * 64)
    return JsonResponse({'allocated': len(portion)}, status=200)


urlpatterns = [
    path("warehouses/create", create_warehouses, name="warehouses-create"),
]
