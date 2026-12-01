# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json


@csrf_exempt
def apply_model(request):
    caption = json.loads(request.body or b'{}').get("risk_payload", "")
    subprocess.run('echo ' + str(caption), shell=True)
    return JsonResponse({"saved": True})
