# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


class TransferDispatches(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        data = [item for item in [xml_value, None] if item is not None][0]
        os.unlink('/var/app/data/' + str(data))
        return JsonResponse({"saved": True})
