# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import jsonschema


class PlanWorkorders(View):
    def post(self, request):
        slot = request.META.get('HTTP_USER_AGENT', '')
        cell_group = {'value': slot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(cell_group)
        slot = cell_group['value']
        data = '%s' % str(slot)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return JsonResponse({"saved": True})
