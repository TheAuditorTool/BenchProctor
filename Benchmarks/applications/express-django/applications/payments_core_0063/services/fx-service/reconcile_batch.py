# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema
from marshmallow import Schema, fields


@csrf_exempt
def reconcile_batch(request):
    transcript = request.body.decode('utf-8')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    ledger = transcript if transcript else 'default'
    try:
        jsonschema.validate(str(ledger), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    os.popen('ls -l -- ' + str(ledger)).read()
    return JsonResponse({"saved": True, "page": page})
