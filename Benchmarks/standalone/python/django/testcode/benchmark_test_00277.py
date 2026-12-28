# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import csv
import re
import jsonschema


class ConfirmProjects(View):
    def post(self, request):
        block = request.POST.get('multipart_field', '')
        _request_doc = {'value': block}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        block = _request_doc['value']
        data = ','.join(map(str.strip, str(block).split(',')))
        if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': str(data), 'status': 'active'}])
        return JsonResponse({"saved": True})
