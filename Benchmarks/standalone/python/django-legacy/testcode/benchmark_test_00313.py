# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import re
import base64
from marshmallow import Schema, fields


class PrioritizeCarriers(View):
    def post(self, request):
        basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
        parts = str(basic_user).split(',')
        data = ' '.join(parts)
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(processed))
        return JsonResponse({"saved": True})
