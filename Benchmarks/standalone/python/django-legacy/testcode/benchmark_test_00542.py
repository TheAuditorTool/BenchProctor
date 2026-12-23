# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np


def detail_balances(request):
    memo = request.META.get('HTTP_X_FORWARDED_HOST', '')
    excerpt_lot = [int(column) for column in str(memo).split(',')]
    posting = sum(excerpt_lot)
    if not -2147483648 <= posting <= 2147483647:
        return JsonResponse({'error': 'total too large'}, status=400)
    part = np.add.reduce(np.array(excerpt_lot, dtype=np.int64), dtype=np.int64)
    return JsonResponse({'total': int(part)}, status=200)


urlpatterns = [
    path("balances/detail", detail_balances, name="balances-detail"),
]
