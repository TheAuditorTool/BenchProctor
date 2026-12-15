# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


class TransferFulfillments(View):
    def post(self, request):
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
        fields = {'value': ua_value}
        data = fields.get('value', '')
        yaml.load(data, Loader=yaml.UnsafeLoader)
        return JsonResponse({"saved": True})
