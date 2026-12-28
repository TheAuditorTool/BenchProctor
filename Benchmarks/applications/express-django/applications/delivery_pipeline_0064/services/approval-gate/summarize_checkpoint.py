# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema
import os


@csrf_exempt
def summarize_checkpoint(request):
    citation = os.environ.get('DELIVERY_INPUT_0064', '')
    memo, _sep, _rest = str(citation).partition('\x00')
    try:
        jsonschema.validate(str(memo), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.run('echo ' + str(memo), shell=True)
    return JsonResponse({"saved": True})
