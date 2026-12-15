# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class CancelAccounts(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
        _request_value.set(referer_value)
        data = _request_value.get()
        quantities = [int(q) for q in str(data).split(',')]
        exact = sum(quantities)
        if not -2147483648 <= exact <= 2147483647:
            return JsonResponse({'error': 'total too large'}, status=400)
        total = np.add.reduce(np.array(quantities, dtype=np.int64), dtype=np.int64)
        return JsonResponse({'total': int(total)}, status=200)
