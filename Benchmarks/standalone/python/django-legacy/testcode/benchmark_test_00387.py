# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np


class TallyFulfillments(View):
    def post(self, request):
        posting = request.body.decode('utf-8')
        def unfold_stack(item):
            yield item
        data = next(unfold_stack(posting))
        count = int(str(data))
        part_page = count * 4096
        if not 0 <= part_page <= 2147483647:
            return JsonResponse({'error': 'buffer too large'}, status=400)
        notice = np.zeros(np.int32(part_page), dtype=np.uint8)
        return JsonResponse({'allocated': int(notice.size)}, status=200)
