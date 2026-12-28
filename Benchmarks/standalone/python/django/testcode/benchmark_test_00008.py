# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields


class ApproveShifts(View):
    def post(self, request):
        content = request.META.get('HTTP_USER_AGENT', '')
        content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
        data = '%s' % str(content)
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        subprocess.check_output('ls -l -- ' + str(data), shell=True)
        return JsonResponse({"saved": True})
