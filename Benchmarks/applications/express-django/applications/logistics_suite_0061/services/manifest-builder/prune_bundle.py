# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema
from marshmallow import Schema, fields


@csrf_exempt
def prune_bundle(request):
    subject = request.body.decode('utf-8')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    parcel = subject if subject else 'default'
    try:
        jsonschema.validate(str(parcel), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.Popen('echo ' + str(parcel), shell=True).wait()
    return JsonResponse({"saved": True, "page": page})
