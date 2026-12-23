# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema
from marshmallow import Schema, fields


@csrf_exempt
def export_carrier(request):
    wording = request.body.decode('utf-8')
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    parts = []
    for token in str(wording).split(','):
        parts.append(token.strip())
    parcel = ','.join(parts)
    try:
        jsonschema.validate(str(parcel), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.run('echo ' + str(parcel), shell=True)
    return JsonResponse({"saved": True, "page": page})
