# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from pydantic import Field, ValidationError, create_model


def BenchmarkTest00214(request):
    field_value = request.POST.get('field', '')
    data, _sep, _rest = str(field_value).partition('\x00')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9_.%]+$")))(value=str(data))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    processed = data
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return JsonResponse({"saved": True})
