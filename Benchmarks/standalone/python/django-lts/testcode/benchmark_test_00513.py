# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def present_card(content):
    def lay_lot():
        return content.strip()
    return lay_lot

class DuplicateRosters(View):
    def post(self, request):
        quote_row = json.loads(request.body or b'{}').get('payload', '')
        quote_row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote_row})['value']
        posting = present_card(quote_row)
        data = posting()
        request.session['data'] = str(data)
        return JsonResponse({"saved": True})
