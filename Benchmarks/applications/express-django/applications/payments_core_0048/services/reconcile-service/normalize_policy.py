# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def normalize_policy(request):
    tagline = (request.POST.getlist('tags') or [''])[0]
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    def normalize(value):
        return value.strip()
    disbursement = normalize(tagline)
    try:
        jsonschema.validate(str(disbursement), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(disbursement), text=True, capture_output=True)
    return JsonResponse({"saved": True, "page": page})
