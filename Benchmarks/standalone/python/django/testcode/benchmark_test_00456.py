# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import timeit
from marshmallow import Schema, fields


class RankLots(View):
    def post(self, request):
        content = request.FILES['upload'].read().decode('utf-8', 'ignore')
        content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
        data = '{}'.format(content)
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        timeit.timeit(stmt=str(data), number=1)
        return JsonResponse({"saved": True})
