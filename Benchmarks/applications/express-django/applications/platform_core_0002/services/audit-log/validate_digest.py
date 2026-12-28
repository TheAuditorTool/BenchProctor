# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import subprocess


@csrf_exempt
def validate_digest(request):
    subject = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    persona = '%s' % (subject,)
    subprocess.run(['sh'], input='ls -l -- ' + str(persona), text=True, capture_output=True)
    return JsonResponse({"saved": True})
