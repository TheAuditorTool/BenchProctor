# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import sys
import json
import jsonschema


class AssignAddresses(View):
    def post(self, request):
        requested = request.GET.get('threshold', '0.8')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        content = request.FILES['upload'].name
        element_card = {'value': content}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(element_card)
        content = element_card['value']
        try:
            data = json.loads(content).get('value', content)
        except (json.JSONDecodeError, AttributeError):
            data = content
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return JsonResponse({"saved": True, "threshold": requested})
