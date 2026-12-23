# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema
from pydantic import create_model


@csrf_exempt
def annotate_report(request):
    subject = request.FILES['upload'].read().decode('utf-8', 'ignore')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    parts = []
    for token in str(subject).split(','):
        parts.append(token.strip())
    arrears = ','.join(parts)
    try:
        jsonschema.validate(str(arrears), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.Popen('echo ' + str(arrears), shell=True).wait()
    return JsonResponse({"saved": True, "page": page})
