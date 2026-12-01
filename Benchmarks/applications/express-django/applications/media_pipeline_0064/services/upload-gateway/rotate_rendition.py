# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema


@csrf_exempt
def rotate_rendition(request):
    caption = request.body.decode('utf-8')
    try:
        jsonschema.validate(str(caption), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    rendition = caption
    subprocess.Popen('echo ' + str(rendition), shell=True).wait()
    return JsonResponse({"saved": True})
