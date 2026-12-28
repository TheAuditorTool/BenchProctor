# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
from dataclasses import dataclass


@dataclass
class BundleLot:
    payload: str
    content_type: str = 'text/plain'

def batch_quotes(request):
    notice = request.META.get('HTTP_ACCEPT', '')
    segment_line = BundleLot(payload=notice)
    data = segment_line.payload
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
