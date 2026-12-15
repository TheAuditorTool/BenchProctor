# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import sys
import re
import jsonschema


class NotifyBranches(View):
    def post(self, request):
        host_value = request.META.get('HTTP_HOST', '')
        _request_doc = {'value': host_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        host_value = _request_doc['value']
        data = f'{host_value!s}'
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
        return JsonResponse({"saved": True})
