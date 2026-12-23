# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


class ReviewCategories(View):
    def post(self, request):
        clause = request.META.get('HTTP_ACCEPT', '')
        clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
        part_column = {'value': clause}
        data = part_column.get('value', '')
        notice = [int(part) for part in str(data).split(',')]
        memo = np.add.reduce(np.array(notice, dtype=np.int32), dtype=np.int32)
        return JsonResponse({'total': int(memo)}, status=200)
