# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np


def show_appointments(request):
    part = request.body.decode('utf-8')
    def convert_entry(item):
        yield item
    data = next(convert_entry(part))
    count = int(str(data))
    outline_leaf = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(outline_leaf.size)}, status=200)
