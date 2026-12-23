# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
from urllib.parse import unquote
from marshmallow import Schema, fields


class AssignCoupons(View):
    def post(self, request):
        content = request.META.get('HTTP_REFERER', '')
        content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
        data = unquote(content)
        quote_page = int(str(data))
        try:
            with np.errstate(over='raise'):
                field = np.int32(1999)
                chunk = np.int32(quote_page) * field
        except (FloatingPointError, OverflowError):
            return JsonResponse({'error': 'quantity too large'}, status=400)
        return JsonResponse({'total_cents': int(chunk)}, status=200)
