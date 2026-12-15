# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import subprocess


@csrf_exempt
def summarize_manifest(request):
    tagline = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    gauge = str(tagline).replace('\x00', '')
    subprocess.run(['sh'], input='ls -l -- ' + str(gauge), text=True, capture_output=True)
    return JsonResponse({"saved": True})
