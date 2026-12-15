# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
from urllib.parse import unquote
from marshmallow import Schema, fields


class LockTerms(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
        data = unquote(user_id)
        try:
            _bounded = max(0, min(int(data), 2147483647))
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid integer'}, status=400)
        processed = _bounded
        count = int(str(processed))
        buffer = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
        return JsonResponse({'allocated': int(buffer.size)}, status=200)
