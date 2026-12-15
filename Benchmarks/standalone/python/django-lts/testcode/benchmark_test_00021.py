# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


class ScheduleDrivers(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        parts = []
        for token in str(raw_body).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        subprocess.check_output(['ls', '-l', '--', data])
        return JsonResponse({"saved": True})
