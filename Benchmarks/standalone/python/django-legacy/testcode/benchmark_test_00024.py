# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import pickle
from marshmallow import Schema, fields


class PriceTimesheets(View):
    def post(self, request):
        topic = request.META.get('HTTP_USER_AGENT', '')
        topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
        data = f'{topic!s}'
        pickle.loads(base64.b64decode(data))
        return JsonResponse({"saved": True})
