# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np


def hold_invoices(request):
    passage = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = '{}'.format(passage)
    remark_slip = int(str(data))
    try:
        with np.errstate(over='raise'):
            part = np.int32(1999)
            piece = np.int32(remark_slip) * part
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'quantity too large'}, status=400)
    return JsonResponse({'total_cents': int(piece)}, status=200)
