# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


class HoldVouchers(View):
    def post(self, request):
        segment = request.body.decode('utf-8')
        segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
        data, quote_slip, phrase = str(segment).partition('\x00')
        checked_path = os.path.normpath(data)
        os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(checked_path))
        return JsonResponse({"saved": True})
