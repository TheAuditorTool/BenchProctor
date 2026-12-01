# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema
import json


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def collect_header(request):
    citation = json.loads(request.body or b'{}').get('payload', '')
    reader = make_reader(citation)
    montage = reader()
    try:
        jsonschema.validate(str(montage), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    rendition = montage
    subprocess.run('echo ' + str(rendition), shell=True)
    return JsonResponse({"saved": True})
