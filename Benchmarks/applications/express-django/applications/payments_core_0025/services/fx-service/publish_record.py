# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema
from marshmallow import Schema, fields


@csrf_exempt
def publish_record(request, path_param):
    headline = request.path.split('/')[-1]
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    def normalize(value):
        return value.strip()
    ledger = normalize(headline)
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    os.system('echo ' + str(ledger))
    return JsonResponse({"saved": True, "page": page})
