# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np


def duplicate_credits(request):
    remark = request.META.get('HTTP_USER_AGENT', '')
    strip_field = list(str(remark).split(','))
    note = []
    while strip_field:
        note.append(strip_field.pop(0).strip())
    data = ','.join(note)
    count = int(str(data))
    row = count * 4096
    if not 0 <= row <= 2147483647:
        return JsonResponse({'error': 'buffer too large'}, status=400)
    passage = np.zeros(np.int32(row), dtype=np.uint8)
    return JsonResponse({'allocated': int(passage.size)}, status=200)


urlpatterns = [
    path("credits/duplicate", duplicate_credits, name="credits-duplicate"),
]
