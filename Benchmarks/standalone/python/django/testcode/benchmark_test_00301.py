# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


class ShowGuests(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
        data = str(auth_header).replace('\x00', '')
        quantities = [int(q) for q in str(data).split(',')]
        total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
        return JsonResponse({'total': int(total)}, status=200)
