# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import timeit
from marshmallow import Schema, fields


class PrioritizePromotions(View):
    def post(self, request):
        upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
        upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
        match {'value': upload_text}:
            case {'value': data}:
                pass
        timeit.timeit(stmt=str(data), number=1)
        return JsonResponse({"saved": True})
