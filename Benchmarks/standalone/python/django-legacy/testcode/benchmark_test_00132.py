# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import shutil
from marshmallow import Schema, fields


class AssignShipments(View):
    def post(self, request):
        forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
        forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
        shutil.copy('/var/app/data/' + str(forwarded_ip), '/var/app/exports/')
        return JsonResponse({"saved": True})
