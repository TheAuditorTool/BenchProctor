# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema


class LeafletStack:
    def __init__(self, record):
        self._raw = record
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class AssignPayments(View):
    def post(self, request):
        item_stack = request.GET.get('id', '')
        data = LeafletStack(item_stack).value
        try:
            jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
        except jsonschema.ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return JsonResponse({"saved": True})
