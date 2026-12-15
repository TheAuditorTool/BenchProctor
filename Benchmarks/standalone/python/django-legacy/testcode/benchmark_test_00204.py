# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
from urllib.parse import unquote
import jsonschema


class ReopenDrivers(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        _request_doc = {'value': field_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field_value = _request_doc['value']
        data = unquote(field_value)
        subprocess.run('echo ' + str(data), shell=True)
        return JsonResponse({"saved": True})
