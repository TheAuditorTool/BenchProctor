# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from marshmallow import Schema, fields


def derive_piece(notice):
    def tidy_leaf():
        return notice.strip()
    return tidy_leaf

class RestoreVisits(View):
    def post(self, request):
        requested = request.GET.get('order_by', 'created')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        excerpt_part = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        excerpt_part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt_part})['value']
        outline = derive_piece(excerpt_part)
        data = outline()
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return JsonResponse({"saved": True, "order_by": requested})
