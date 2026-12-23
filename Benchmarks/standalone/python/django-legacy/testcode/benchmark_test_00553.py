# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
import json


class PrioritizeClinics(View):
    def post(self, request):
        notice = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        data = [item for item in [notice, None] if item is not None][0]
        entry_part = int(str(data))
        try:
            with np.errstate(over='raise'):
                part = np.int32(1999)
                portion = np.int32(entry_part) * part
        except (FloatingPointError, OverflowError):
            return JsonResponse({'error': 'quantity too large'}, status=400)
        return JsonResponse({'total_cents': int(portion)}, status=200)
