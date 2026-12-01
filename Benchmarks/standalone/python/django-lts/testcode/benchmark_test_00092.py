# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema


def BenchmarkTest00092(request):
    raw_body = request.body.decode('utf-8')
    try:
        jsonschema.validate(str(raw_body), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    processed = raw_body
    os.system('echo ' + str(processed))
    return JsonResponse({"saved": True})
