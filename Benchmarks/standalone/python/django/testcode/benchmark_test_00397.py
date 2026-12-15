# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import json
from marshmallow import Schema, fields


class PinBookings(View):
    def post(self, request):
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
        fields = {'value': nested_value}
        data = fields.get('value', '')
        os.unlink('/var/app/data/' + str(data))
        return JsonResponse({"saved": True})
