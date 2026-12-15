# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
from marshmallow import Schema, fields


class CreateTasks(View):
    def post(self, request):
        basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
        data = f'{basic_user!s}'
        eval(str(data))
        return JsonResponse({"saved": True})
