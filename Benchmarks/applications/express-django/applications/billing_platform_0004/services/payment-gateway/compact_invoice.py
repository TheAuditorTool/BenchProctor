# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema


@csrf_exempt
def compact_invoice(request):
    citation = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    parts = str(citation).split(',')
    remittance = ' '.join(parts)
    try:
        jsonschema.validate(str(remittance), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    arrears = remittance
    subprocess.Popen('echo ' + str(arrears), shell=True).wait()
    return JsonResponse({"saved": True})
