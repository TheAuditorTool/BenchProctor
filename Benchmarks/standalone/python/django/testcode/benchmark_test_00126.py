# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np


def estimate_batches(request):
    passage = request.META.get('HTTP_USER_AGENT', '')
    notice_card = list(str(passage).split(','))
    remark = []
    while notice_card:
        remark.append(notice_card.pop(0).strip())
    data = ','.join(remark)
    count = int(str(data))
    draft = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(draft.size)}, status=200)
