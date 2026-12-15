# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import base64
import jsonschema
from marshmallow import Schema, fields


@csrf_exempt
def format_window(request):
    citation = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    if citation:
        dunning = citation
    else:
        dunning = ''
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(dunning), text=True, capture_output=True)
    return JsonResponse({"saved": True, "page": page})
