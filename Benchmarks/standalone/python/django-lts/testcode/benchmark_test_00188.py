# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def prioritize_devices(request, path_param):
    path_value = path_param
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    form = FormData(payload=path_value)
    data = form.payload
    quantities = [int(q) for q in str(data).split(',')]
    exact = sum(quantities)
    if not -2147483648 <= exact <= 2147483647:
        return JsonResponse({'error': 'total too large'}, status=400)
    total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
    return JsonResponse({'total': int(total)}, status=200)


urlpatterns = [
    path("devices/prioritize/<path:path_param>", prioritize_devices, name="devices-prioritize"),
]
