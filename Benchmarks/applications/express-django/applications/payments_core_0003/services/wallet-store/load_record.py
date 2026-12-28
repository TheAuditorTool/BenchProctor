# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema
from marshmallow import Schema, fields


@csrf_exempt
def load_record(request, path_param):
    notice = request.path.split('/')[-1]
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    parts = []
    for token in str(notice).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    try:
        jsonschema.validate(str(remittance), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.Popen('echo ' + str(remittance), shell=True).wait()
    return JsonResponse({"saved": True, "page": page})
