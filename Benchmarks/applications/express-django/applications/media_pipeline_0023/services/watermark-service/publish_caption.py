# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema


@csrf_exempt
def publish_caption(request):
    quotation = request.META.get('HTTP_AUTHORIZATION', '')
    montage, _sep, _rest = str(quotation).partition('\x00')
    try:
        jsonschema.validate(str(montage), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    rendition = montage
    subprocess.run('echo ' + str(rendition), shell=True)
    return JsonResponse({"saved": True})
