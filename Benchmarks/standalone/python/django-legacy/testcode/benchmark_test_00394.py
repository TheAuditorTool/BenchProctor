# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import sys
import re
import base64
from marshmallow import Schema, fields


class ReserveMenus(View):
    def post(self, request):
        basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
        data = ' '.join(str(basic_user).split())
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
        return JsonResponse({"saved": True})
