# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import re
from marshmallow import Schema, fields


class PauseSeasons(View):
    def post(self, request):
        requested = request.GET.get('order_by', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return JsonResponse({'error': 'forbidden'}, status=400)
            request.session['order_by'] = requested
        snapshot = request.body.decode('utf-8')
        snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
        data, _sep, _rest = str(snapshot).partition('\x00')
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        subprocess.run('echo ' + str(data), shell=True)
        return JsonResponse({"saved": True})
