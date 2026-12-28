# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema


class MergeParcels(View):
    def post(self, request):
        listing = request.META.get('HTTP_REFERER', '')
        data = [item for item in [listing, None] if item is not None][0]
        try:
            jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
        except jsonschema.ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return JsonResponse({"saved": True})
