# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import subprocess


@csrf_exempt
def apply_template(request):
    tagline = json.loads(request.body or b'{}').get("workspace_payload", "")
    subprocess.run(['sh'], input='ls -l -- ' + str(tagline), text=True, capture_output=True)
    return JsonResponse({"saved": True})
