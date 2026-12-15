# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponse
import json
import jsonschema


class NotifyPlans(View):
    def post(self, request, path_param):
        path_value = path_param
        _request_doc = {'value': path_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        path_value = _request_doc['value']
        try:
            data = json.loads(path_value).get('value', path_value)
        except (json.JSONDecodeError, AttributeError):
            data = path_value
        target = str(data)
        if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        processed = target
        resp = HttpResponse()
        resp['Refresh'] = '0; url=' + str(processed)
        return resp
