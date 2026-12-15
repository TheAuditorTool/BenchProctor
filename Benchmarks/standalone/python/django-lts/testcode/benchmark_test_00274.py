# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np


def activate_kits(request):
    raw_body = request.body.decode('utf-8')
    data = ','.join(map(str.strip, str(raw_body).split(',')))
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return JsonResponse({'total': int(total)}, status=200)


urlpatterns = [
    path("kits/activate", activate_kits, name="kits-activate"),
]
