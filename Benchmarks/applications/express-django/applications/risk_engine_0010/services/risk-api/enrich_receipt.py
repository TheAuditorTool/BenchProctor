# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema
import json


@csrf_exempt
def enrich_receipt(request):
    passage = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    if passage:
        verdict = passage
    else:
        verdict = ''
    try:
        jsonschema.validate(str(verdict), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.run('echo ' + str(verdict), shell=True)
    return JsonResponse({"saved": True, "page": page})
