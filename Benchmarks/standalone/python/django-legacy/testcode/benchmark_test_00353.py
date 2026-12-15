# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ctypes
import json


def approve_tours(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    def normalize(value):
        return value.strip()
    data = normalize(json_value)
    count = int(str(data))
    exact = count * 64
    if not 0 <= exact <= 4294967295:
        return JsonResponse({'error': 'record count too large'}, status=400)
    records = ctypes.create_string_buffer(exact)
    return JsonResponse({'allocated': len(records)}, status=200)


urlpatterns = [
    path("tours/approve", approve_tours, name="tours-approve"),
]
