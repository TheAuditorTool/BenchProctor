# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import sys
import jsonschema


class PlanWarranties(View):
    def post(self, request):
        caption = request.COOKIES.get('session_token', '')
        _request_doc = {'value': caption}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        caption = _request_doc['value']
        data = '%s' % (caption,)
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return JsonResponse({"saved": True})
