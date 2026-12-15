# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np


def restore_payments(request):
    raw_body = request.body.decode('utf-8')
    data = str(raw_body).replace('\x00', '')
    quantity = int(str(data))
    try:
        with np.errstate(over='raise'):
            unit_price = np.int32(1999)
            total_cents = np.int32(quantity) * unit_price
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'quantity too large'}, status=400)
    return JsonResponse({'total_cents': int(total_cents)}, status=200)
