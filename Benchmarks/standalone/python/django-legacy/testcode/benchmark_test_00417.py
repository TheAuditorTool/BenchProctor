# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import sys
import re
import base64
from marshmallow import Schema, fields


class ActivateVisits(View):
    def post(self, request):
        requested = request.GET.get('direction', 'desc')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['direction'] = requested
        listing = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
        data = str(listing).replace('\x00', '')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return JsonResponse({"saved": True})
