# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import subprocess
import jsonschema


class DetailWorkorders(View):
    def post(self, request):
        section = request.META.get('HTTP_X_FORWARDED_HOST', '')
        _request_doc = {'value': section}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        section = _request_doc['value']
        resolve_slip = lambda panel_batch: panel_batch.strip()
        data = resolve_slip(section)
        requested = request.GET.get('task', 'whoami')
        if requested not in ('ls', 'cat', 'date', 'whoami'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['task'] = requested
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
        return JsonResponse({"saved": True})
