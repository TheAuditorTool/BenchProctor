# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import json
import jsonschema


class HoldDepartments(View):
    def post(self, request):
        json_value = json.loads(request.body or b'{}').get('payload', '')
        _request_doc = {'value': json_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        json_value = _request_doc['value']
        data = '{}'.format(json_value)
        digest = hashlib.new('md5', str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
