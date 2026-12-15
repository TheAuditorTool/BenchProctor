# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import jsonschema


class FinalizeRentals(View):
    def post(self, request):
        multipart_value = request.POST.get('multipart_field', '')
        _request_doc = {'value': multipart_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        multipart_value = _request_doc['value']
        data, _sep, _rest = str(multipart_value).partition('\x00')
        parsed = json.loads(data)
        return JsonResponse({'parsed': str(parsed)}, status=200)
