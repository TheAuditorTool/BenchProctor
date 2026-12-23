# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema
from marshmallow import Schema, fields


@csrf_exempt
def merge_window(request, path_param):
    note = request.path.split('/')[-1]
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    try:
        jsonschema.validate(str(note), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    os.popen('ls -l -- ' + str(note)).read()
    return JsonResponse({"saved": True, "page": page})
