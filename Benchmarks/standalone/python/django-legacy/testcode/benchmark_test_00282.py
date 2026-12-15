# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
import base64
from marshmallow import Schema, fields


class HoldPromotions(View):
    def post(self, request):
        basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
        quantity = int(str(basic_user))
        try:
            with np.errstate(over='raise'):
                unit_price = np.int32(1999)
                total_cents = np.int32(quantity) * unit_price
        except (FloatingPointError, OverflowError):
            return JsonResponse({'error': 'quantity too large'}, status=400)
        return JsonResponse({'total_cents': int(total_cents)}, status=200)
