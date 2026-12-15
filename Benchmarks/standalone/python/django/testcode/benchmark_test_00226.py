# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import jsonschema
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class PinMemberships(View):
    def post(self, request, path_param):
        path_value = path_param
        path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
        reader = make_reader(path_value)
        data = reader()
        page = request.GET.get('page', '1')
        try:
            jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
        except jsonschema.ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
        return JsonResponse({"saved": True, "page": page})
