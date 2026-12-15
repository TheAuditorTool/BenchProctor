# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
import jsonschema
from marshmallow import Schema, fields


class SplitCampaigns(View):
    def post(self, request, path_param):
        path_value = path_param
        path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
        data, _sep, _rest = str(path_value).partition('\x00')
        page = request.GET.get('page', '1')
        try:
            jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
        except jsonschema.ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        try:
            jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
        except jsonschema.ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        processed = data
        print('user action: ' + str(processed), file=sys.stderr)
        return JsonResponse({"saved": True, "page": page})
