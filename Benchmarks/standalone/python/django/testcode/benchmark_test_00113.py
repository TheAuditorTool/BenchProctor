# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np


class SplitRefunds(View):
    def post(self, request):
        note = request.META.get('HTTP_X_FORWARDED_HOST', '')
        data = '%s' % str(note)
        sample_leaf = [int(passage) for passage in str(data).split(',')]
        piece = sum(sample_leaf)
        if not -2147483648 <= piece <= 2147483647:
            return JsonResponse({'error': 'total too large'}, status=400)
        draft = np.add.reduce(np.array(sample_leaf, dtype=np.int64), dtype=np.int64)
        return JsonResponse({'total': int(draft)}, status=200)
