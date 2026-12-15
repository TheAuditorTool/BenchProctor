# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import base64
import jsonschema
from marshmallow import Schema, fields


@csrf_exempt
def rotate_policy(request):
    note = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    parts = str(note).split(',')
    persona = ' '.join(parts)
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.check_output('ls -l -- ' + str(persona), shell=True)
    return JsonResponse({"saved": True, "page": page})
