# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np


def create_guests(request):
    memo = request.META.get('HTTP_X_FORWARDED_HOST', '')
    part_leaf = [int(notice) for notice in str(memo).split(',')]
    part = np.add.reduce(np.array(part_leaf, dtype=np.int32), dtype=np.int32)
    return JsonResponse({'total': int(part)}, status=200)


urlpatterns = [
    path("guests/create", create_guests, name="guests-create"),
]
