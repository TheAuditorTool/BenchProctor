# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import shutil
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class PausePurchases(View):
    def post(self, request):
        forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
        forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
        form = FormData(payload=forwarded_host)
        data = form.payload
        shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
        return JsonResponse({"saved": True})
