# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import shutil
import os
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class SettlePrescriptions(View):
    def post(self, request):
        xml_value = request.body.decode('utf-8')
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        form = FormData(payload=xml_value)
        data = form.payload
        checked_path = os.path.join('/var/app/data', os.path.basename(data))
        shutil.copy(checked_path, '/var/app/exports/')
        return JsonResponse({"saved": True})
